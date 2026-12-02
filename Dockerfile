# Stage 1: Install dependencies
FROM node:18-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Stage 2: Development with hot reload
FROM node:18-alpine AS dev
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV WATCHPACK_POLLING=true
ENV CHOKIDAR_USEPOLLING=true
ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE 3000

CMD ["npm", "run", "dev"]

# Stage 3: Build application
FROM node:18-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Parameterized API endpoints (keep local defaults if not overridden)
ARG NEXT_PUBLIC_API_GATEWAY_URL=""
ARG NEXT_PUBLIC_AUTH_API_URL="http://localhost:8000"
ARG NEXT_PUBLIC_SETTINGS_API_URL="http://localhost:8001"
ARG NEXT_PUBLIC_GAMES_API_URL="http://localhost:8002"
ARG NEXT_PUBLIC_ATTRIBUTES_API_URL="http://localhost:8003"
ARG NEXT_PUBLIC_ITEMS_API_URL="http://localhost:8004"
ARG NEXT_PUBLIC_BUNDLES_API_URL="http://localhost:8005"
ARG NEXT_PUBLIC_CURRENCY_API_URL="http://localhost:8006"
ARG NEXT_PUBLIC_TRANSACTIONS_API_URL="http://localhost:8007"
ARG NEXT_PUBLIC_USERS_API_URL="http://localhost:8008"

ENV NEXT_PUBLIC_API_GATEWAY_URL=${NEXT_PUBLIC_API_GATEWAY_URL}
ENV NEXT_PUBLIC_AUTH_API_URL=${NEXT_PUBLIC_AUTH_API_URL}
ENV NEXT_PUBLIC_SETTINGS_API_URL=${NEXT_PUBLIC_SETTINGS_API_URL}
ENV NEXT_PUBLIC_GAMES_API_URL=${NEXT_PUBLIC_GAMES_API_URL}
ENV NEXT_PUBLIC_ATTRIBUTES_API_URL=${NEXT_PUBLIC_ATTRIBUTES_API_URL}
ENV NEXT_PUBLIC_ITEMS_API_URL=${NEXT_PUBLIC_ITEMS_API_URL}
ENV NEXT_PUBLIC_BUNDLES_API_URL=${NEXT_PUBLIC_BUNDLES_API_URL}
ENV NEXT_PUBLIC_CURRENCY_API_URL=${NEXT_PUBLIC_CURRENCY_API_URL}
ENV NEXT_PUBLIC_TRANSACTIONS_API_URL=${NEXT_PUBLIC_TRANSACTIONS_API_URL}
ENV NEXT_PUBLIC_USERS_API_URL=${NEXT_PUBLIC_USERS_API_URL}
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# Stage 3: Production runner
FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]

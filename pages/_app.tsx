import "../styles/styles.scss";
import Head from "next/head";
import type { AppProps } from "next/app";
import { Fragment, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthAdminProvider } from "../services/admin/authAdminContext";
import type { NextPageWithLayout } from "@/types";

export default function MyApp({ Component, pageProps }: AppProps) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						retry: 1,
						refetchOnWindowFocus: false,
						staleTime: 30 * 1000,
					},
				},
			})
	);

	const getLayout = (Component as NextPageWithLayout).getLayout ?? ((page) => page);

	return (
		<Fragment>
			<Head>
				<meta charSet="utf-8" />
				<meta httpEquiv="X-UA-Compatible" content="IE=edge" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="manifest" href="/manifest.json" />
				<link rel="icon" href="/favicon.png" />
				<meta name="theme-color" content="#000000" />
				<meta name="msapplication-TileColor" content="#ffffff" />
			</Head>
			<QueryClientProvider client={queryClient}>
				<AuthAdminProvider>{getLayout(<Component {...pageProps} />)}</AuthAdminProvider>
			</QueryClientProvider>
		</Fragment>
	);
}

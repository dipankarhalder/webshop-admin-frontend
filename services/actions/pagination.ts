import type { ApiPaginationMeta, PaginatedFetchResult } from "@/types";

export async function fetchAllPaginated<TRecord>(
	fetchOnePage: (page: number, limit: number) => Promise<PaginatedFetchResult<TRecord>>,
	pageLimit = 100,
	maxPages = 50
): Promise<TRecord[]> {
	const first = await fetchOnePage(1, pageLimit);
	const allItems = [...(first.items || [])];
	const totalPages = Math.min(first.pagination?.pages || 1, maxPages);

	if (totalPages <= 1) {
		return allItems;
	}

	const pageRequests: Array<Promise<PaginatedFetchResult<TRecord>>> = [];
	for (let page = 2; page <= totalPages; page += 1) {
		pageRequests.push(fetchOnePage(page, pageLimit));
	}

	const rest = await Promise.all(pageRequests);
	for (const result of rest) {
		if (Array.isArray(result.items)) {
			allItems.push(...result.items);
		}
	}

	return allItems;
}

export function extractPaginationMeta(
	raw: Partial<ApiPaginationMeta> | undefined,
	fallbackPage: number,
	fallbackLimit: number,
	itemCount: number
): ApiPaginationMeta {
	const limit = raw?.limit || fallbackLimit;
	const total = typeof raw?.total === "number" ? raw.total : itemCount;
	const pages =
		typeof raw?.pages === "number" && raw.pages >= 1
			? raw.pages
			: Math.max(1, Math.ceil(total / limit));
	return {
		page: raw?.page || fallbackPage,
		limit,
		total,
		pages,
	};
}

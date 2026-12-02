import { useCallback, useMemo, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthGuard } from "./useAuthGuard";
import type {
	ConfirmActionState,
	CrudFormValues,
	PaginatedFetchResult,
	UseCrudModuleOptions,
	UseCrudModuleResult,
} from "@/types";

export function useCrudModule<TRecord>({
	queryKey,
	invalidateKeys,
	enabled = true,
	initialPageSize = 10,
	fetchItems,
	fetchPage,
	fetchDetails,
	createItem,
	editItem,
	softDeleteItem,
	deleteItem,
}: UseCrudModuleOptions<TRecord>): UseCrudModuleResult<TRecord> {
	const queryClient = useQueryClient();
	const [pageIndex, setPageIndex] = useState(0);
	const [pageSize, setPageSize] = useState(initialPageSize);
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecordState] = useState<TRecord | null>(null);
	const [viewLoading, setViewLoading] = useState(false);
	const [editRecord, setEditRecord] = useState<TRecord | null>(null);
	const [confirmAction, setConfirmAction] = useState<ConfirmActionState | null>(null);

	useAuthGuard();

	const setViewRecord = useCallback(
		(record: TRecord | null) => {
			setViewRecordState(record);
			if (!record || !fetchDetails) {
				setViewLoading(false);
				return;
			}
			setViewLoading(true);
			void fetchDetails(record)
				.then((detailed) => {
					if (detailed) {
						setViewRecordState(detailed);
					}
				})
				.catch(() => undefined)
				.finally(() => {
					setViewLoading(false);
				});
		},
		[fetchDetails]
	);

	const invalidateAll = useCallback(() => {
		void queryClient.invalidateQueries({ queryKey });
		if (invalidateKeys) {
			for (const key of invalidateKeys) {
				void queryClient.invalidateQueries({ queryKey: key });
			}
		}
	}, [invalidateKeys, queryClient, queryKey]);

	const isServerPaginated = Boolean(fetchPage);
	const effectiveQueryKey = useMemo(
		() =>
			isServerPaginated
				? [...queryKey, "page", pageIndex + 1, "limit", pageSize]
				: queryKey,
		[isServerPaginated, pageIndex, pageSize, queryKey]
	);

	const query = useQuery<PaginatedFetchResult<TRecord>>({
		queryKey: effectiveQueryKey,
		enabled,
		placeholderData: keepPreviousData,
		queryFn: async () => {
			if (fetchPage) {
				return fetchPage({ page: pageIndex + 1, limit: pageSize });
			}
			const list = fetchItems ? await fetchItems() : [];
			return { items: list };
		},
	});

	const createMutation = useMutation({
		mutationFn: async (values: CrudFormValues) => {
			if (!createItem) return;
			const res = await createItem(values);
			if (res && res.status >= 400) {
				throw new Error(res.data?.message || "Failed to create record.");
			}
		},
		onSuccess: () => {
			setCreateOpen(false);
			invalidateAll();
		},
	});

	const editMutation = useMutation({
		mutationFn: async ({
			values,
			record,
		}: {
			values: CrudFormValues;
			record: TRecord;
		}) => {
			if (!editItem) return;
			const res = await editItem(values, record);
			if (res && res.status >= 400) {
				throw new Error(res.data?.message || "Failed to update record.");
			}
		},
		onSuccess: () => {
			setEditRecord(null);
			invalidateAll();
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: async (record: TRecord) => {
			if (!softDeleteItem) return;
			const res = await softDeleteItem(record);
			if (res && res.status >= 400) {
				throw new Error(res.data?.message || "Failed to soft delete record.");
			}
		},
		onSuccess: invalidateAll,
	});

	const deleteMutation = useMutation({
		mutationFn: async (record: TRecord) => {
			if (!deleteItem) return;
			const res = await deleteItem(record);
			if (res && res.status >= 400) {
				throw new Error(res.data?.message || "Failed to delete record.");
			}
		},
		onSuccess: invalidateAll,
	});

	const requestSoftDelete = useCallback(
		(
			record: TRecord,
			label: string,
			title = "Soft Delete Record",
			confirmLabel = "Soft Delete"
		) => {
			setConfirmAction({
				title,
				message: `Are you sure you want to soft delete "${label}"?`,
				confirmLabel,
				danger: false,
				onConfirm: () => softDeleteMutation.mutateAsync(record),
			});
		},
		[softDeleteMutation]
	);

	const requestDelete = useCallback(
		(record: TRecord, label: string, title = "Delete Record Permanently") => {
			setConfirmAction({
				title,
				message: `Permanently delete "${label}"? This action cannot be undone.`,
				confirmLabel: "Delete",
				danger: true,
				onConfirm: () => deleteMutation.mutateAsync(record),
			});
		},
		[deleteMutation]
	);

	const handleCreate = useCallback(
		(values: CrudFormValues) => createMutation.mutateAsync(values),
		[createMutation]
	);

	const handleSaveEdit = useCallback(
		(values: CrudFormValues, record: TRecord) => editMutation.mutateAsync({ values, record }),
		[editMutation]
	);

	const refetch = useCallback(() => {
		void query.refetch();
	}, [query]);

	const items = query.data?.items || [];
	const pagination = query.data?.pagination;
	const totalCount = pagination?.total ?? items.length;
	const serverPagination = useMemo(
		() =>
			isServerPaginated
				? {
						pageIndex,
						pageSize,
						totalCount,
						pageCount: pagination?.pages ?? Math.max(1, Math.ceil(totalCount / pageSize)),
						isFetching: query.isFetching,
						onPageChange: (nextIndex: number) => setPageIndex(Math.max(0, nextIndex)),
						onPageSizeChange: (nextSize: number) => {
							setPageSize(nextSize);
							setPageIndex(0);
						},
					}
				: undefined,
		[isServerPaginated, pageIndex, pageSize, pagination?.pages, query.isFetching, totalCount]
	);

	return useMemo(
		() => ({
			items,
			totalCount,
			isLoading: query.isLoading || (isServerPaginated && !query.data && query.isFetching),
			isError: query.isError,
			errorMessage:
				query.error instanceof Error ? query.error.message : "Failed to load records.",
			refetch,
			serverPagination,
			createOpen,
			setCreateOpen,
			viewRecord,
			viewLoading,
			setViewRecord,
			editRecord,
			setEditRecord,
			confirmAction,
			setConfirmAction,
			handleCreate,
			handleSaveEdit,
			requestSoftDelete,
			requestDelete,
		}),
		[
			confirmAction,
			createOpen,
			editRecord,
			handleCreate,
			handleSaveEdit,
			isServerPaginated,
			items,
			query.data,
			query.error,
			query.isError,
			query.isFetching,
			query.isLoading,
			refetch,
			requestDelete,
			requestSoftDelete,
			serverPagination,
			setViewRecord,
			totalCount,
			viewLoading,
			viewRecord,
		]
	);
}

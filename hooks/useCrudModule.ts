import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthGuard } from "./useAuthGuard";
import type {
	ConfirmActionState,
	CrudFormValues,
	UseCrudModuleOptions,
	UseCrudModuleResult,
} from "@/types";

export function useCrudModule<TRecord>({
	queryKey,
	invalidateKeys,
	fetchItems,
	createItem,
	editItem,
	softDeleteItem,
	deleteItem,
}: UseCrudModuleOptions<TRecord>): UseCrudModuleResult<TRecord> {
	const queryClient = useQueryClient();
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState<TRecord | null>(null);
	const [editRecord, setEditRecord] = useState<TRecord | null>(null);
	const [confirmAction, setConfirmAction] = useState<ConfirmActionState | null>(null);

	useAuthGuard();

	const invalidateAll = () => {
		queryClient.invalidateQueries({ queryKey });
		if (invalidateKeys) {
			for (const key of invalidateKeys) {
				queryClient.invalidateQueries({ queryKey: key });
			}
		}
	};

	const { data: items = [], isLoading } = useQuery<TRecord[]>({
		queryKey,
		queryFn: fetchItems,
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

	const requestSoftDelete = (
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
	};

	const requestDelete = (
		record: TRecord,
		label: string,
		title = "Delete Record Permanently"
	) => {
		setConfirmAction({
			title,
			message: `Permanently delete "${label}"? This action cannot be undone.`,
			confirmLabel: "Delete",
			danger: true,
			onConfirm: () => deleteMutation.mutateAsync(record),
		});
	};

	return {
		items,
		isLoading,
		createOpen,
		setCreateOpen,
		viewRecord,
		setViewRecord,
		editRecord,
		setEditRecord,
		confirmAction,
		setConfirmAction,
		handleCreate: (values) => createMutation.mutateAsync(values),
		handleSaveEdit: (values, record) => editMutation.mutateAsync({ values, record }),
		requestSoftDelete,
		requestDelete,
	};
}

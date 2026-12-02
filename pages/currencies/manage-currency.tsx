import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_virtual_currencies } from "@/actions/currency";
import {
	edit_virtual_currency,
	soft_delete_currency_item,
	delete_currency_item,
} from "@/actions/crud";
import HeaderVCurrency from "@/currency/headerVCurrency";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const CURRENCY_EDIT_FIELDS = [
	{ name: "currency_name", label: "Currency Name" },
	{ name: "description", label: "Description" },
	{
		name: "is_enabled",
		label: "Status",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive / Soft Deleted" },
		],
	},
];

export default function ManageCurrency() {
	const queryClient = useQueryClient();
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: currencies = [], isLoading } = useQuery({
		queryKey: ["currencies"],
		queryFn: async () => {
			const res = await get_all_virtual_currencies();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load currencies");
			return res.data?.data?.items || [];
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			edit_virtual_currency({
				currency_sku: record.currency_sku,
				...values,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["currencies"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_currency_item(record.currency_sku),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["currencies"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_currency_item(record.currency_sku),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["currencies"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "currency_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.currency_name}</b>,
			},
			{
				accessorKey: "currency_sku",
				header: "SKU",
			},
			{
				accessorKey: "is_free",
				header: "Free",
				cell: ({ getValue }) => (getValue() ? "Yes" : "No"),
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
			},
			{
				id: "status",
				accessorKey: "is_enabled",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<div className={item.is_enabled ? "tableStatus active" : "tableStatus"}>
							<p>{item.is_enabled ? "Active" : "Inactive"}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Currency",
										message: `Are you sure you want to soft delete "${item.currency_name}"?`,
										confirmLabel: "Soft Delete",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Currency Permanently",
										message: `Permanently delete "${item.currency_name}"? This action cannot be undone.`,
										confirmLabel: "Delete",
										danger: true,
										onConfirm: () => deleteMutation.mutateAsync(item),
									})
								}
							/>
						</div>
					);
				},
			},
		],
		[softDeleteMutation, deleteMutation]
	);

	return (
		<AdminLayout layoutProps={{ title: "Manage Currency", description: "Manage Currency" }}>
			<div className="allPageCover">
				<HeaderVCurrency listCurrency={currencies.length} />
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={currencies}
							columns={columns}
							searchPlaceholder="Search currencies by name or SKU..."
							emptyMessage="No currencies found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<ViewDetailsModal title="Currency Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Virtual Currency"
				record={editRecord}
				fields={CURRENCY_EDIT_FIELDS}
				onSave={(values, record) => editMutation.mutateAsync({ values, record })}
				onClose={() => setEditRecord(null)}
			/>
			<ConfirmActionModal
				open={Boolean(confirmAction)}
				title={confirmAction?.title}
				message={confirmAction?.message}
				confirmLabel={confirmAction?.confirmLabel}
				danger={confirmAction?.danger}
				onConfirm={confirmAction?.onConfirm}
				onClose={() => setConfirmAction(null)}
			/>
		</AdminLayout>
	);
}

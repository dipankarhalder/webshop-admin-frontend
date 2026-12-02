import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import HeaderItems from "@/items/headerItems";
import TanStackDataTable from "@/shared/TanStackDataTable";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_items_data, update_virtual_item } from "@/actions/items";
import { soft_delete_virtual_item, delete_virtual_item } from "@/actions/crud";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const ITEM_EDIT_FIELDS = [
	{ name: "virtual_item_name", label: "Item Name" },
	{ name: "virtual_item_desc", label: "Description" },
	{
		name: "virtual_item_status",
		label: "Status",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive / Soft Deleted" },
		],
	},
	{
		name: "is_show_in_store",
		label: "Show in Store",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Yes" },
			{ value: false, label: "No" },
		],
	},
];

export default function ManageItems() {
	const queryClient = useQueryClient();
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: items = [], isLoading } = useQuery({
		queryKey: ["items"],
		queryFn: async () => {
			const res = await get_all_items_data();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load items");
			return res.data?.data?.items || [];
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			update_virtual_item({
				virtual_item_sku: record.virtual_item_sku,
				...values,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["items"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_virtual_item(record.virtual_item_sku),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_virtual_item(record.virtual_item_sku),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["items"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "virtual_item_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.virtual_item_name}</b>,
			},
			{
				accessorKey: "virtual_item_sku",
				header: "SKU",
			},
			{
				accessorKey: "is_show_in_store",
				header: "Store Visible",
				cell: ({ getValue }) => (getValue() ? "Yes" : "No"),
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
			},
			{
				id: "status",
				accessorKey: "virtual_item_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<div className={item.virtual_item_status ? "tableStatus active" : "tableStatus"}>
							<p>{item.virtual_item_status ? "Active" : "Inactive"}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Item",
										message: `Are you sure you want to soft delete "${item.virtual_item_name}"?`,
										confirmLabel: "Soft Delete",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Item Permanently",
										message: `Permanently delete "${item.virtual_item_name}"? This action cannot be undone.`,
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
		<AdminLayout layoutProps={{ title: "Manage Items", description: "Manage Items" }}>
			<div className="allPageCover">
				<HeaderItems listItems={items.length} csvlistdownload={items} />
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={items}
							columns={columns}
							searchPlaceholder="Search items by name or SKU..."
							emptyMessage="No items found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<ViewDetailsModal title="Item Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Virtual Item"
				record={editRecord}
				fields={ITEM_EDIT_FIELDS}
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

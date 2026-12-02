import moment from "moment";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import HeaderItems from "@/items/headerItems";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { useCrudModule } from "@/hooks/useCrudModule";
import { get_all_items_data, update_virtual_item } from "@/actions/items";
import { soft_delete_virtual_item, delete_virtual_item } from "@/actions/crud";
import type { CrudField, ItemRecord } from "@/types";

const ITEM_EDIT_FIELDS: CrudField[] = [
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
	const crud = useCrudModule<ItemRecord>({
		queryKey: ["items"],
		fetchItems: async () => {
			const res = await get_all_items_data();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load items");
			return res.data?.data?.items || [];
		},
		editItem: (values, record) =>
			update_virtual_item({ virtual_item_sku: record.virtual_item_sku, ...values }),
		softDeleteItem: (record) => soft_delete_virtual_item(record.virtual_item_sku),
		deleteItem: (record) => delete_virtual_item(record.virtual_item_sku),
	});

	const columns = useMemo<ColumnDef<ItemRecord>[]>(
		() => [
			{
				accessorKey: "virtual_item_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.virtual_item_name}</b>,
			},
			{ accessorKey: "virtual_item_sku", header: "SKU" },
			{
				accessorKey: "is_show_in_store",
				header: "Store Visible",
				cell: ({ row }) => (row.original.is_show_in_store ? "Yes" : "No"),
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ row }) =>
					row.original.createdAt ? moment(row.original.createdAt).format("YYYY-MM-DD") : "-",
			},
			{
				id: "status",
				accessorKey: "virtual_item_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<StatusBadge label={item.virtual_item_status ? "Active" : "Inactive"} active={Boolean(item.virtual_item_status)}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() => crud.requestSoftDelete(item, item.virtual_item_name, "Soft Delete Item")}
								onDelete={() => crud.requestDelete(item, item.virtual_item_name, "Delete Item Permanently")}
							/>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<ItemRecord>
			layoutTitle="Manage Items"
			headingTitle="Manage List of Items"
			breadcrumb="... / Items / Manage Items"
			viewModalTitle="Item Details"
			editModalTitle="Edit Virtual Item"
			searchPlaceholder="Search items by name or SKU..."
			emptyMessage="No items found"
			editFields={ITEM_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={<HeaderItems listItems={crud.items.length} csvlistdownload={crud.items} />}
		/>
	);
}

import moment from "moment";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import HeaderBundle from "@/bundles/headerBundle";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { useCrudModule } from "@/hooks/useCrudModule";
import { get_all_bundle_items, update_bundle_item } from "@/actions/bundle";
import { soft_delete_bundle_item, delete_bundle_item } from "@/actions/crud";
import type { BundleRecord, CrudField } from "@/types";

const BUNDLE_EDIT_FIELDS: CrudField[] = [
	{ name: "bundle_name", label: "Bundle Name" },
	{ name: "bundle_desc", label: "Description" },
	{
		name: "bundle_status",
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

export default function ManageBundles() {
	const crud = useCrudModule<BundleRecord>({
		queryKey: ["bundles"],
		fetchItems: async () => {
			const res = await get_all_bundle_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load bundles");
			return res.data?.data?.items || [];
		},
		editItem: (values, record) =>
			update_bundle_item({
				game_xsolla_id: record.game_xsolla_id,
				bundle_sku: record.bundle_sku,
				bundle_name: values.bundle_name,
				bundle_desc: values.bundle_desc,
				is_enabled: values.bundle_status,
				is_show_in_store: values.is_show_in_store,
			}),
		softDeleteItem: (record) => soft_delete_bundle_item(record.bundle_sku),
		deleteItem: (record) => delete_bundle_item(record.bundle_sku),
	});

	const columns = useMemo<ColumnDef<BundleRecord>[]>(
		() => [
			{
				accessorKey: "bundle_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.bundle_name}</b>,
			},
			{ accessorKey: "bundle_sku", header: "SKU" },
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
				accessorKey: "bundle_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<StatusBadge label={item.bundle_status ? "Active" : "Inactive"} active={Boolean(item.bundle_status)}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() => crud.requestSoftDelete(item, item.bundle_name, "Soft Delete Bundle")}
								onDelete={() => crud.requestDelete(item, item.bundle_name, "Delete Bundle Permanently")}
							/>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<BundleRecord>
			layoutTitle="Manage Bundles"
			headingTitle="Manage List of Bundles"
			breadcrumb="... / Bundles / Manage Bundles"
			viewModalTitle="Bundle Details"
			editModalTitle="Edit Bundle"
			searchPlaceholder="Search bundles by name or SKU..."
			emptyMessage="No bundles found"
			editFields={BUNDLE_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={<HeaderBundle listBundles={crud.items.length} csvlistdownload={crud.items} />}
		/>
	);
}

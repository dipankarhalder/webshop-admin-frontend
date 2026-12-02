import moment from "moment";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { useCrudModule } from "@/hooks/useCrudModule";
import { ensureGameId } from "@/config/coreFunc";
import { get_all_attribute_items, add_attribute_item } from "@/actions/attribute";
import {
	edit_attribute_item,
	soft_delete_attribute_item,
	delete_attribute_item,
} from "@/actions/crud";
import type { AttributeRecord, CrudField } from "@/types";

const ATTR_CREATE_FIELDS: CrudField[] = [
	{ name: "external_id", label: "External ID", required: true, placeholder: "e.g. weapon_type" },
	{ name: "attribute_name", label: "Category Name", required: true, placeholder: "e.g. Weapon Type" },
];

const ATTR_EDIT_FIELDS: CrudField[] = [
	{ name: "attribute_name", label: "Category Name", required: true },
	{
		name: "attribute_status",
		label: "Status",
		type: "select",
		options: [
			{ value: "Y", label: "Active (Y)" },
			{ value: "N", label: "Inactive (N)" },
			{ value: "D", label: "Soft Deleted (D)" },
		],
	},
];

export default function GameCategories() {
	const crud = useCrudModule<AttributeRecord>({
		queryKey: ["attributes", "game"],
		invalidateKeys: [["attributes"]],
		fetchItems: async () => {
			const res = await get_all_attribute_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load categories");
			return res.data?.data || [];
		},
		createItem: async (values) => {
			const gameId = await ensureGameId();
			if (!gameId) throw new Error("No game found. Please create or select a game first.");
			return add_attribute_item({ game_xsolla_id: gameId, ...values });
		},
		editItem: (values, record) =>
			edit_attribute_item({ external_id: record.external_id, ...values }),
		softDeleteItem: (record) => soft_delete_attribute_item(record.external_id),
		deleteItem: (record) => delete_attribute_item(record.external_id),
	});

	const columns = useMemo<ColumnDef<AttributeRecord>[]>(
		() => [
			{
				accessorKey: "attribute_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.attribute_name}</b>,
			},
			{ accessorKey: "external_id", header: "External ID" },
			{
				id: "valuesCount",
				header: "Values",
				accessorFn: (row) => (row.values || []).length,
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ row }) =>
					row.original.createdAt ? moment(row.original.createdAt).format("YYYY-MM-DD") : "-",
			},
			{
				id: "status",
				accessorKey: "attribute_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					const statusLabel =
						item.attribute_status === "Y"
							? "Active"
							: item.attribute_status === "D"
							? "Deleted"
							: "Inactive";
					return (
						<StatusBadge label={statusLabel} active={item.attribute_status === "Y"}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() => crud.requestSoftDelete(item, item.attribute_name, "Soft Delete Category")}
								onDelete={() => crud.requestDelete(item, item.attribute_name, "Delete Category Permanently")}
							/>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<AttributeRecord>
			layoutTitle="Game Categories"
			headingTitle="Game Categories"
			breadcrumb="... / Categories / Game Categories"
			createButtonLabel="Create Category"
			createModalTitle="Create Game Category"
			viewModalTitle="Category Details"
			editModalTitle="Edit Category"
			searchPlaceholder="Search game categories..."
			emptyMessage="No game categories found"
			createFields={ATTR_CREATE_FIELDS}
			editFields={ATTR_EDIT_FIELDS}
			columns={columns}
			crud={crud}
		/>
	);
}

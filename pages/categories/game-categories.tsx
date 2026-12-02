import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCrudModule } from "@/hooks/useCrudModule";
import { ensureGameId } from "@/config/coreFunc";
import {
	add_attribute_item,
	get_all_attribute_items,
	get_single_attribute,
} from "@/actions/attribute";
import {
	edit_attribute_item,
	soft_delete_attribute_item,
	delete_attribute_item,
} from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { AttributeRecord, CrudField, NextPageWithLayout } from "@/types";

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

const GameCategories: NextPageWithLayout = () => {
	const { gameId, isResolving } = useActiveGame();
	const queryKey = useMemo(() => ["attributes", "game", gameId || ""], [gameId]);
	const invalidateKeys = useMemo(() => [["attributes"]], []);

	const crud = useCrudModule<AttributeRecord>({
		queryKey,
		invalidateKeys,
		enabled: !isResolving,
		fetchPage: async ({ page, limit }) => {
			if (!gameId) return { items: [] };
			const res = await get_all_attribute_items({ game_xsolla_id: gameId, page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load categories");
			const items: AttributeRecord[] = res.data?.data || [];
			return {
				items,
				pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
			};
		},
		fetchDetails: async (record) => {
			const res = await get_single_attribute({
				game_xsolla_id: record.game_xsolla_id || gameId,
				attribute_external_id: record.external_id,
			});
			return res?.status === 200 ? res.data?.data || null : null;
		},
		createItem: async (values) => {
			const targetGameId = gameId || (await ensureGameId());
			if (!targetGameId) throw new Error("No game found. Please create or select a game first.");
			return add_attribute_item({ game_xsolla_id: targetGameId, ...values });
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
				cell: ({ row }) => formatDate(row.original.createdAt),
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
};

GameCategories.getLayout = getAdminLayout({
	title: "Game Categories",
	description: "Game Categories",
});

export default GameCategories;

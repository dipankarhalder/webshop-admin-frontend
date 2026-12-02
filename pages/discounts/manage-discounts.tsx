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
import { extractPaginationMeta, fetchAllPaginated } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { AttributeRecord, CrudField, NextPageWithLayout } from "@/types";

const DISCOUNT_CREATE_FIELDS: CrudField[] = [
	{ name: "external_id", label: "Discount Code / ID", required: true, placeholder: "e.g. SUMMER25" },
	{ name: "attribute_name", label: "Discount Title", required: true, placeholder: "e.g. Summer 25% Off" },
];

const DISCOUNT_EDIT_FIELDS: CrudField[] = [
	{ name: "attribute_name", label: "Discount Title", required: true },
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

const ManageDiscounts: NextPageWithLayout = () => {
	const { gameId, isResolving } = useActiveGame();
	const queryKey = useMemo(() => ["attributes", "discounts", gameId || ""], [gameId]);
	const invalidateKeys = useMemo(() => [["attributes"]], []);

	const crud = useCrudModule<AttributeRecord>({
		queryKey,
		invalidateKeys,
		enabled: !isResolving,
		fetchItems: async () => {
			if (!gameId) return [];
			const all = await fetchAllPaginated(async (page, limit) => {
				const res = await get_all_attribute_items({
					game_xsolla_id: gameId,
					page,
					limit,
				});
				if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load discounts");
				const items: AttributeRecord[] = res.data?.data || [];
				return {
					items,
					pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
				};
			});
			return all.filter((a) => String(a.external_id || "").startsWith("discount_"));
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
			const rawCode = String(values.external_id || "");
			const code = rawCode.startsWith("discount_") ? rawCode : `discount_${rawCode}`;
			return add_attribute_item({
				game_xsolla_id: targetGameId,
				external_id: code,
				attribute_name: values.attribute_name,
			});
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
				header: "Discount Title",
				cell: ({ row }) => <b>{row.original.attribute_name}</b>,
			},
			{
				id: "code",
				header: "Code",
				accessorFn: (row) => String(row.external_id || "").replace(/^discount_/, ""),
			},
			{ accessorKey: "game_xsolla_id", header: "Game ID" },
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
								onSoftDelete={() => crud.requestSoftDelete(item, item.attribute_name, "Soft Delete Discount")}
								onDelete={() => crud.requestDelete(item, item.attribute_name, "Delete Discount Permanently")}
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
			headingTitle="Manage Discounts"
			breadcrumb="... / Discounts / Manage Discounts"
			createButtonLabel="Create Discount"
			createModalTitle="Create Discount"
			viewModalTitle="Discount Details"
			editModalTitle="Edit Discount"
			searchPlaceholder="Search discounts by title or code..."
			emptyMessage="No discounts found"
			createFields={DISCOUNT_CREATE_FIELDS}
			editFields={DISCOUNT_EDIT_FIELDS}
			columns={columns}
			crud={crud}
		/>
	);
};

ManageDiscounts.getLayout = getAdminLayout({
	title: "Manage Discounts",
	description: "Manage Discounts",
});

export default ManageDiscounts;

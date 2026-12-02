import { useCallback, useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import HeaderItems from "@/items/headerItems";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCrudModule } from "@/hooks/useCrudModule";
import {
	get_all_items_data,
	get_single_item,
	update_virtual_item,
} from "@/actions/items";
import { soft_delete_virtual_item, delete_virtual_item } from "@/actions/crud";
import { extractPaginationMeta, fetchAllPaginated } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { CrudField, ItemRecord, NextPageWithLayout } from "@/types";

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

const ManageItems: NextPageWithLayout = () => {
	const { gameId, isResolving } = useActiveGame();
	const queryKey = useMemo(() => ["items", gameId || ""], [gameId]);

	const fetchPage = useCallback(
		async ({ page, limit }: { page: number; limit: number }) => {
			if (!gameId) return { items: [] };
			const res = await get_all_items_data({ game_xsolla_id: gameId, page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load items");
			const items: ItemRecord[] = res.data?.data?.items || [];
			return {
				items,
				pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
			};
		},
		[gameId]
	);

	const crud = useCrudModule<ItemRecord>({
		queryKey,
		enabled: !isResolving,
		fetchPage,
		fetchDetails: async (record) => {
			const res = await get_single_item({
				game_xsolla_id: record.game_xsolla_id || gameId,
				item_sku: record.virtual_item_sku,
			});
			return res?.status === 200 ? res.data?.data || null : null;
		},
		editItem: (values, record) =>
			update_virtual_item({ virtual_item_sku: record.virtual_item_sku, ...values }),
		softDeleteItem: (record) => soft_delete_virtual_item(record.virtual_item_sku),
		deleteItem: (record) => delete_virtual_item(record.virtual_item_sku),
	});

	const fetchExportData = useCallback(
		() => fetchAllPaginated((page, limit) => fetchPage({ page, limit })),
		[fetchPage]
	);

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
				cell: ({ row }) => formatDate(row.original.createdAt),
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
			headingTitle="Manage List of Items"
			breadcrumb="... / Items / Manage Items"
			viewModalTitle="Item Details"
			editModalTitle="Edit Virtual Item"
			searchPlaceholder="Search items by name or SKU..."
			emptyMessage="No items found"
			editFields={ITEM_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={
				<HeaderItems
					listItems={crud.totalCount}
					csvlistdownload={crud.items}
					fetchExportData={fetchExportData}
				/>
			}
		/>
	);
};

ManageItems.getLayout = getAdminLayout({
	title: "Manage Items",
	description: "Manage Items",
});

export default ManageItems;

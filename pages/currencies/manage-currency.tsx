import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import HeaderVCurrency from "@/currency/headerVCurrency";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCrudModule } from "@/hooks/useCrudModule";
import { get_all_virtual_currencies, get_virtual_currency } from "@/actions/currency";
import {
	edit_virtual_currency,
	soft_delete_currency_item,
	delete_currency_item,
} from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { CrudField, CurrencyRecord, NextPageWithLayout } from "@/types";

const CURRENCY_EDIT_FIELDS: CrudField[] = [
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

const ManageCurrency: NextPageWithLayout = () => {
	const { gameId, isResolving } = useActiveGame();
	const queryKey = useMemo(() => ["currencies", gameId || ""], [gameId]);
	const invalidateKeys = useMemo(() => [["currency-packages", gameId || ""]], [gameId]);

	const crud = useCrudModule<CurrencyRecord>({
		queryKey,
		invalidateKeys,
		enabled: !isResolving,
		fetchPage: async ({ page, limit }) => {
			if (!gameId) return { items: [] };
			const res = await get_all_virtual_currencies({ game_xsolla_id: gameId, page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load currencies");
			const items: CurrencyRecord[] = res.data?.data?.items || [];
			return {
				items,
				pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
			};
		},
		fetchDetails: async (record) => {
			const res = await get_virtual_currency({
				game_xsolla_id: record.game_xsolla_id || gameId,
				currency_sku: record.currency_sku,
			});
			return res?.status === 200 ? res.data?.data || null : null;
		},
		editItem: (values, record) =>
			edit_virtual_currency({ currency_sku: record.currency_sku, ...values }),
		softDeleteItem: (record) => soft_delete_currency_item(record.currency_sku),
		deleteItem: (record) => delete_currency_item(record.currency_sku),
	});

	const columns = useMemo<ColumnDef<CurrencyRecord>[]>(
		() => [
			{
				accessorKey: "currency_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.currency_name}</b>,
			},
			{ accessorKey: "currency_sku", header: "SKU" },
			{
				accessorKey: "is_free",
				header: "Free",
				cell: ({ row }) => (row.original.is_free ? "Yes" : "No"),
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ row }) => formatDate(row.original.createdAt),
			},
			{
				id: "status",
				accessorKey: "is_enabled",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<StatusBadge label={item.is_enabled ? "Active" : "Inactive"} active={Boolean(item.is_enabled)}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() => crud.requestSoftDelete(item, item.currency_name, "Soft Delete Currency")}
								onDelete={() => crud.requestDelete(item, item.currency_name, "Delete Currency Permanently")}
							/>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<CurrencyRecord>
			headingTitle="Manage Currency"
			breadcrumb="... / Currencies / Manage Currency"
			viewModalTitle="Currency Details"
			editModalTitle="Edit Virtual Currency"
			searchPlaceholder="Search currencies by name or SKU..."
			emptyMessage="No currencies found"
			editFields={CURRENCY_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={<HeaderVCurrency listCurrency={crud.totalCount} />}
		/>
	);
};

ManageCurrency.getLayout = getAdminLayout({
	title: "Manage Currency",
	description: "Manage Currency",
});

export default ManageCurrency;

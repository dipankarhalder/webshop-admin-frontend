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
	add_virtual_currency,
	get_all_virtual_currencies,
	get_virtual_currency,
} from "@/actions/currency";
import {
	edit_virtual_currency,
	soft_delete_currency_item,
	delete_currency_item,
} from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { CrudField, CurrencyRecord, NextPageWithLayout } from "@/types";

const PKG_CREATE_FIELDS: CrudField[] = [
	{ name: "currency_sku", label: "Package SKU", required: true, placeholder: "e.g. pkg_gems_100" },
	{ name: "currency_name", label: "Package Name", required: true, placeholder: "e.g. 100 Gems Pack" },
	{ name: "description", label: "Description", placeholder: "Optional description" },
	{
		name: "is_enabled",
		label: "Status",
		type: "select",
		isBoolean: true,
		defaultValue: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive" },
		],
	},
	{
		name: "is_free",
		label: "Free Package",
		type: "select",
		isBoolean: true,
		defaultValue: false,
		options: [
			{ value: false, label: "No (Paid)" },
			{ value: true, label: "Yes (Free)" },
		],
	},
];

const PKG_EDIT_FIELDS: CrudField[] = [
	{ name: "currency_name", label: "Package Name", required: true },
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

const CurrencyPackage: NextPageWithLayout = () => {
	const { gameId, isResolving } = useActiveGame();
	const queryKey = useMemo(() => ["currency-packages", gameId || ""], [gameId]);
	const invalidateKeys = useMemo(() => [["currencies", gameId || ""]], [gameId]);

	const crud = useCrudModule<CurrencyRecord>({
		queryKey,
		invalidateKeys,
		enabled: !isResolving,
		fetchPage: async ({ page, limit }) => {
			if (!gameId) return { items: [] };
			const res = await get_all_virtual_currencies({ game_xsolla_id: gameId, page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load currency packages");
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
		createItem: async (values) => {
			const targetGameId = gameId || (await ensureGameId());
			if (!targetGameId) throw new Error("No game found. Please create or select a game first.");
			return add_virtual_currency({ game_xsolla_id: targetGameId, ...values });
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
				header: "Package Name",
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
								onSoftDelete={() => crud.requestSoftDelete(item, item.currency_name, "Soft Delete Currency Package")}
								onDelete={() => crud.requestDelete(item, item.currency_name, "Delete Currency Package Permanently")}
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
			headingTitle="Currency Packages"
			breadcrumb="... / Currencies / Currency Package"
			createButtonLabel="Create Package"
			createModalTitle="Create Currency Package"
			viewModalTitle="Package Details"
			editModalTitle="Edit Currency Package"
			searchPlaceholder="Search currency packages..."
			emptyMessage="No currency packages found"
			createFields={PKG_CREATE_FIELDS}
			editFields={PKG_EDIT_FIELDS}
			columns={columns}
			crud={crud}
		/>
	);
};

CurrencyPackage.getLayout = getAdminLayout({
	title: "Currency Package",
	description: "Currency Package",
});

export default CurrencyPackage;

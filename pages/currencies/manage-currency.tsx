import moment from "moment";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import HeaderVCurrency from "@/currency/headerVCurrency";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { useCrudModule } from "@/hooks/useCrudModule";
import { get_all_virtual_currencies } from "@/actions/currency";
import {
	edit_virtual_currency,
	soft_delete_currency_item,
	delete_currency_item,
} from "@/actions/crud";
import type { CrudField, CurrencyRecord } from "@/types";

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

export default function ManageCurrency() {
	const crud = useCrudModule<CurrencyRecord>({
		queryKey: ["currencies"],
		invalidateKeys: [["currency-packages"]],
		fetchItems: async () => {
			const res = await get_all_virtual_currencies();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load currencies");
			return res.data?.data?.items || [];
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
				cell: ({ row }) =>
					row.original.createdAt ? moment(row.original.createdAt).format("YYYY-MM-DD") : "-",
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
			layoutTitle="Manage Currency"
			headingTitle="Manage Currency"
			breadcrumb="... / Currencies / Manage Currency"
			viewModalTitle="Currency Details"
			editModalTitle="Edit Virtual Currency"
			searchPlaceholder="Search currencies by name or SKU..."
			emptyMessage="No currencies found"
			editFields={CURRENCY_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={<HeaderVCurrency listCurrency={crud.items.length} />}
		/>
	);
}

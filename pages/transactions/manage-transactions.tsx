import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Plus } from "@/ui/wsIcons";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import InternalPaymentModal from "@/transactions/InternalPaymentModal";
import { Button, PageHeading, StatusBadge, WsIcon } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCrudModule } from "@/hooks/useCrudModule";
import { ensureGameId } from "@/config/coreFunc";
import {
	get_all_transactions,
	get_transaction_details,
	update_transaction_status,
} from "@/actions/transaction";
import { soft_delete_transaction_item, delete_transaction_item } from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { axiosmaininst } from "../../services/coreConfig";
import { createOrder } from "../../services/endPoints";
import { formatDateTime } from "../../utils/formatDate";
import type { CrudField, NextPageWithLayout, TransactionRecord } from "@/types";

const TXN_CREATE_FIELDS: CrudField[] = [
	{ name: "user_id", label: "User ID / Email", required: true, placeholder: "player@webshop.com" },
	{ name: "item_sku", label: "Item / Bundle SKU", required: true, placeholder: "sword_01" },
	{ name: "amount", label: "Amount", type: "number", required: true, defaultValue: "10" },
	{ name: "currency", label: "Currency", defaultValue: "USD" },
];

const TXN_EDIT_FIELDS: CrudField[] = [
	{
		name: "status",
		label: "Transaction Status",
		type: "select",
		options: [
			{ value: "initiated", label: "Initiated" },
			{ value: "pending", label: "Pending" },
			{ value: "completed", label: "Completed" },
			{ value: "failed", label: "Failed" },
			{ value: "refunded", label: "Refunded / Soft Deleted" },
		],
	},
];

const ManageTransactions: NextPageWithLayout = () => {
	const { gameId } = useActiveGame();
	const queryKey = useMemo(() => ["transactions", gameId || ""], [gameId]);
	const [paymentTarget, setPaymentTarget] = useState<TransactionRecord | null>(null);
	const [paymentModalOpen, setPaymentModalOpen] = useState(false);

	const crud = useCrudModule<TransactionRecord>({
		queryKey,
		fetchPage: async ({ page, limit }) => {
			const res = await get_all_transactions({ page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load transactions");
			const items: TransactionRecord[] = res.data?.data || [];
			return {
				items,
				pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
			};
		},
		fetchDetails: async (record) => {
			const res = await get_transaction_details(record.order_id);
			return res?.status === 200 ? res.data?.data || null : null;
		},
		createItem: async (values) => {
			const targetGameId = gameId || (await ensureGameId());
			if (!targetGameId) throw new Error("No game found. Please create or select a game first.");
			return axiosmaininst.post(createOrder, {
				game_xsolla_id: targetGameId,
				...values,
				amount: Number(values.amount || 0),
			});
		},
		editItem: (values, record) =>
			update_transaction_status({
				order_id: record.order_id,
				status: String(values.status || ""),
			}),
		softDeleteItem: (record) => soft_delete_transaction_item(record.order_id),
		deleteItem: (record) => delete_transaction_item(record.order_id),
	});

	const columns = useMemo<ColumnDef<TransactionRecord>[]>(
		() => [
			{
				accessorKey: "order_id",
				header: "Order ID",
				cell: ({ row }) => <b>{row.original.order_id}</b>,
			},
			{ accessorKey: "item_sku", header: "Item SKU" },
			{
				id: "amountDisplay",
				header: "Amount",
				accessorFn: (row) => `${row.amount ?? 0} ${row.currency || ""}`.trim(),
			},
			{
				accessorKey: "createdAt",
				header: "Date",
				cell: ({ row }) => formatDateTime(row.original.createdAt),
			},
			{
				id: "status",
				accessorKey: "status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<StatusBadge label={item.status || "pending"} active={item.status === "completed"}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() =>
									crud.requestSoftDelete(item, item.order_id, "Soft Delete Transaction", "Mark Refunded")
								}
								onDelete={() => crud.requestDelete(item, item.order_id, "Delete Transaction Permanently")}
							/>
							<Button
								variant="secondary"
								style={{ padding: "4px 8px", fontSize: "11px" }}
								onClick={() => {
									setPaymentTarget(item);
									setPaymentModalOpen(true);
								}}
							>
								Pay / Status
							</Button>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<TransactionRecord>
			headingTitle="Manage Transactions"
			breadcrumb="... / Transactions / Manage Transactions"
			createButtonLabel="Create Order"
			createModalTitle="Create Transaction Order"
			viewModalTitle="Transaction Details"
			editModalTitle="Edit Transaction Status"
			searchPlaceholder="Search transactions by order ID or SKU..."
			emptyMessage="No transactions found"
			createFields={TXN_CREATE_FIELDS}
			editFields={TXN_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={
				<PageHeading
					title="Manage Transactions"
					count={crud.totalCount}
					showCount={!crud.isLoading}
					breadcrumb="... / Transactions / Manage Transactions"
					actions={
						<>
							<Button
								variant="secondary"
								onClick={() => {
									setPaymentTarget(null);
									setPaymentModalOpen(true);
								}}
							>
								Internal Payment
							</Button>
							<Button variant="create" onClick={() => crud.setCreateOpen(true)}>
								<WsIcon icon={Plus} /> Create Order
							</Button>
						</>
					}
				/>
			}
			extraContent={
				<InternalPaymentModal
					open={paymentModalOpen}
					initialTransaction={paymentTarget}
					gameId={gameId}
					onClose={() => {
						setPaymentModalOpen(false);
						setPaymentTarget(null);
					}}
				/>
			}
		/>
	);
};

ManageTransactions.getLayout = getAdminLayout({
	title: "Manage Transactions",
	description: "Manage Transactions",
});

export default ManageTransactions;

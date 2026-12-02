import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { HiPlus } from "react-icons/hi";
import { redirectToLogin, ensureGameId } from "@/config/coreFunc";
import { get_all_transactions, update_transaction_status } from "@/actions/transaction";
import { soft_delete_transaction_item, delete_transaction_item } from "@/actions/crud";
import { axiosmaininst } from "../../services/coreConfig";
import { createOrder } from "../../services/endPoints";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const TXN_CREATE_FIELDS = [
	{ name: "user_id", label: "User ID / Email", required: true, placeholder: "player@webshop.com" },
	{ name: "item_sku", label: "Item / Bundle SKU", required: true, placeholder: "sword_01" },
	{ name: "amount", label: "Amount", type: "number", required: true, defaultValue: "10" },
	{ name: "currency", label: "Currency", defaultValue: "USD" },
];

const TXN_EDIT_FIELDS = [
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

export default function ManageTransactions() {
	const queryClient = useQueryClient();
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: transactionList = [], isLoading } = useQuery({
		queryKey: ["transactions"],
		queryFn: async () => {
			const res = await get_all_transactions();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load transactions");
			return res.data?.data || [];
		},
	});

	const createMutation = useMutation({
		mutationFn: async (values: Record<string, any>) => {
			const gameId = await ensureGameId();
			if (!gameId) {
				throw new Error("No game found. Please create or select a game first.");
			}
			const res = await axiosmaininst.post(createOrder, {
				game_xsolla_id: gameId,
				...values,
				amount: Number(values.amount || 0),
			});
			if (res?.status !== 201 && res?.status !== 200) {
				throw new Error(res?.data?.message || "Failed to create order.");
			}
			return res;
		},
		onSuccess: () => {
			setCreateOpen(false);
			queryClient.invalidateQueries({ queryKey: ["transactions"] });
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			update_transaction_status({
				order_id: record.order_id,
				status: values.status,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["transactions"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_transaction_item(record.order_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["transactions"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_transaction_item(record.order_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["transactions"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "order_id",
				header: "Order ID",
				cell: ({ row }) => <b>{row.original.order_id}</b>,
			},
			{
				accessorKey: "item_sku",
				header: "Item SKU",
			},
			{
				id: "amountDisplay",
				header: "Amount",
				accessorFn: (row) => `${row.amount ?? 0} ${row.currency || ""}`.trim(),
			},
			{
				accessorKey: "createdAt",
				header: "Date",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD HH:mm") : "-"),
			},
			{
				id: "status",
				accessorKey: "status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<div className={item.status === "completed" ? "tableStatus active" : "tableStatus"}>
							<p>{item.status}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Transaction",
										message: `Are you sure you want to soft delete (mark refunded) order "${item.order_id}"?`,
										confirmLabel: "Mark Refunded",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Transaction Permanently",
										message: `Permanently delete order "${item.order_id}"? This action cannot be undone.`,
										confirmLabel: "Delete",
										danger: true,
										onConfirm: () => deleteMutation.mutateAsync(item),
									})
								}
							/>
						</div>
					);
				},
			},
		],
		[softDeleteMutation, deleteMutation]
	);

	return (
		<AdminLayout
			layoutProps={{
				title: "Manage Transactions",
				description: "Manage Transactions",
			}}
		>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Manage Transactions{" "}
							<b>{!isLoading && `${transactionList.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Transactions / Manage Transactions</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Order
					</button>
				</div>
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={transactionList}
							columns={columns}
							searchPlaceholder="Search transactions by order ID or SKU..."
							emptyMessage="No transactions found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create Transaction Order"
				open={createOpen}
				fields={TXN_CREATE_FIELDS}
				onCreate={(values) => createMutation.mutateAsync(values)}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Transaction Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Transaction Status"
				record={editRecord}
				fields={TXN_EDIT_FIELDS}
				onSave={(values, record) => editMutation.mutateAsync({ values, record })}
				onClose={() => setEditRecord(null)}
			/>
			<ConfirmActionModal
				open={Boolean(confirmAction)}
				title={confirmAction?.title}
				message={confirmAction?.message}
				confirmLabel={confirmAction?.confirmLabel}
				danger={confirmAction?.danger}
				onConfirm={confirmAction?.onConfirm}
				onClose={() => setConfirmAction(null)}
			/>
		</AdminLayout>
	);
}

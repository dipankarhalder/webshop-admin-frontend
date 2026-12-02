import moment from "moment";
import { useContext, useEffect, useRef, useState } from "react";
import { HiPlus } from "react-icons/hi";
import { redirectToLogin, getGameId } from "@/config/coreFunc";
import { TransactionCategoryContext } from "@/admin/transactionAdminContext";
import { soft_delete_transaction_item, delete_transaction_item } from "@/actions/crud";
import { axiosmaininst } from "../../services/coreConfig";
import { createOrder } from "../../services/endPoints";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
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
	const fetchRef = useRef(false);
	const {
		isLoadTransactions,
		transactionList,
		getAllTransactionsList,
		handleUpdateTransactionStatus,
	} = useContext(TransactionCategoryContext);

	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		getAllTransactionsList();
	}, []);

	const handleCreate = async (values) => {
		const game = getGameId();
		const res = await axiosmaininst.post(createOrder, {
			game_xsolla_id: game?.value || "1001",
			...values,
			amount: Number(values.amount || 0),
		});
		if (res?.status !== 201 && res?.status !== 200) {
			throw new Error(res?.data?.message || "Failed to create order.");
		}
		setCreateOpen(false);
		getAllTransactionsList();
	};

	const handleSaveEdit = async (values, record) => {
		await handleUpdateTransactionStatus({
			order_id: record.order_id,
			status: values.status,
		});
		setEditRecord(null);
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete (mark refunded) order "${record.order_id}"?`)) return;
		await soft_delete_transaction_item(record.order_id);
		getAllTransactionsList();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete order "${record.order_id}"?`)) return;
		await delete_transaction_item(record.order_id);
		getAllTransactionsList();
	};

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
							<b>{isLoadTransactions && `${transactionList.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Transactions / Manage Transactions</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Order
					</button>
				</div>
				<div className="pageBody">
					{isLoadTransactions ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div className="tableGameName">Order ID</div>
								<div className="tableGameId">Item SKU</div>
								<div className="tableAddDate">Amount</div>
								<div className="tableUpdateDate">Date</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{transactionList.length > 0 ? (
									transactionList.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<p>{item.order_id}</p>
												</b>
											</div>
											<div className="tableGameId">{item.item_sku}</div>
											<div className="tableAddDate">
												{item.amount} {item.currency}
											</div>
											<div className="tableUpdateDate">
												{item.createdAt
													? moment(item.createdAt).format("YYYY-MM-DD HH:mm")
													: "-"}
											</div>
											<div
												className={
													item.status === "completed"
														? "tableStatus active"
														: "tableStatus"
												}
											>
												<p>{item.status}</p>
												<RowActionButtons
													onView={() => setViewRecord(item)}
													onEdit={() => setEditRecord(item)}
													onSoftDelete={() => handleSoftDelete(item)}
													onDelete={() => handleDelete(item)}
												/>
											</div>
										</div>
									))
								) : (
									<div className="appTableRowItem">
										<div className="tableGameName">No transactions found</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create Transaction Order"
				open={createOpen}
				fields={TXN_CREATE_FIELDS}
				onCreate={handleCreate}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Transaction Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Transaction Status"
				record={editRecord}
				fields={TXN_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

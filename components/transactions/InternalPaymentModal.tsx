import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AdminPopup from "@/shared/adminPopup";
import { Button, FormInput } from "@/ui";
import {
	create_payment_token,
	generate_payment_card,
	get_payment_status,
	process_internal_payment,
} from "@/actions/transaction";
import type { TransactionRecord } from "@/types";

interface PaymentHistoryEntry {
	status: string;
	message: string;
	timestamp?: string;
}

export default function InternalPaymentModal({
	open,
	initialTransaction,
	gameId,
	onClose,
}: {
	open: boolean;
	initialTransaction: TransactionRecord | null;
	gameId: string | null;
	onClose: () => void;
}) {
	const queryClient = useQueryClient();
	const [orderId, setOrderId] = useState("");
	const [userId, setUserId] = useState("");
	const [itemSku, setItemSku] = useState("");
	const [amount, setAmount] = useState("10");
	const [currency, setCurrency] = useState("USD");
	const [cardNumber, setCardNumber] = useState("");
	const [statusMsg, setStatusMsg] = useState("");
	const [errorMsg, setErrorMsg] = useState("");
	const [history, setHistory] = useState<PaymentHistoryEntry[]>([]);
	const [busy, setBusy] = useState(false);

	useEffect(() => {
		if (!open) return;
		setOrderId(initialTransaction?.order_id || "");
		setUserId(initialTransaction?.user_id || "");
		setItemSku(initialTransaction?.item_sku || "");
		setAmount(String(initialTransaction?.amount ?? 10));
		setCurrency(initialTransaction?.currency || "USD");
		setCardNumber("");
		setStatusMsg("");
		setErrorMsg("");
		setHistory([]);
	}, [initialTransaction, open]);

	if (!open) return null;

	const handleGenerateCard = async () => {
		setErrorMsg("");
		setBusy(true);
		try {
			const res = await generate_payment_card();
			const generated = res?.data?.data?.card_number;
			if (res?.status === 200 && generated) {
				setCardNumber(generated);
				setStatusMsg("Generated 16-digit internal reference card.");
			} else {
				setErrorMsg(res?.data?.message || "Failed to generate card number.");
			}
		} finally {
			setBusy(false);
		}
	};

	const handleInitiateToken = async () => {
		setErrorMsg("");
		setStatusMsg("");
		if (!userId.trim() || !itemSku.trim() || !gameId) {
			setErrorMsg("Game ID, User ID, and Item SKU are required to initiate payment.");
			return;
		}
		setBusy(true);
		try {
			const res = await create_payment_token({
				order_id: orderId.trim() || undefined,
				user_id: userId.trim(),
				game_xsolla_id: gameId,
				item_sku: itemSku.trim(),
				amount: Number(amount || 0),
				currency: currency.trim() || "USD",
			});
			if (res?.status === 201 || res?.status === 200) {
				const data = res.data?.data;
				if (data?.order_id) setOrderId(data.order_id);
				if (data?.suggested_16_digit_number) {
					setCardNumber(data.suggested_16_digit_number);
				}
				setHistory(data?.payment_status_history || []);
				setStatusMsg(res.data?.message || "Payment initiated.");
				void queryClient.invalidateQueries({ queryKey: ["transactions"] });
			} else {
				setErrorMsg(res?.data?.message || "Failed to initiate payment.");
			}
		} finally {
			setBusy(false);
		}
	};

	const handlePay = async () => {
		setErrorMsg("");
		setStatusMsg("");
		if (!cardNumber.trim()) {
			setErrorMsg("Enter or generate a 16-digit card number first.");
			return;
		}
		setBusy(true);
		try {
			const res = await process_internal_payment({
				order_id: orderId.trim() || undefined,
				user_id: userId.trim() || undefined,
				game_xsolla_id: gameId || undefined,
				item_sku: itemSku.trim() || undefined,
				amount: Number(amount || 0),
				currency: currency.trim() || "USD",
				card_number: cardNumber.trim(),
			});
			const data = res?.data?.data;
			if (data?.order_id) setOrderId(data.order_id);
			if (Array.isArray(data?.payment_status_history)) {
				setHistory(data.payment_status_history);
			}
			if (res?.status === 200) {
				setStatusMsg(res.data?.message || "Payment completed.");
				void queryClient.invalidateQueries({ queryKey: ["transactions"] });
			} else {
				setErrorMsg(res?.data?.message || "Payment failed.");
				void queryClient.invalidateQueries({ queryKey: ["transactions"] });
			}
		} finally {
			setBusy(false);
		}
	};

	const handleCheckStatus = async () => {
		if (!orderId.trim()) {
			setErrorMsg("Enter an Order ID to check status.");
			return;
		}
		setErrorMsg("");
		setBusy(true);
		try {
			const res = await get_payment_status(orderId.trim());
			if (res?.status === 200) {
				setStatusMsg(`Current status: ${res.data?.payment_status || res.data?.data?.status}`);
				setHistory(res.data?.data?.payment_status_history || []);
			} else {
				setErrorMsg(res?.data?.message || "Transaction not found.");
			}
		} finally {
			setBusy(false);
		}
	};

	return (
		<AdminPopup
			width={"560px"}
			headingPop="Internal Payment Console"
			closePopup={onClose}
			disableClose={busy}
			headingAlign="left"
		>
			<div className="crudModalForm">
				<FormInput
					label="Order ID (optional when initiating)"
					value={orderId}
					placeholder="ORD-..."
					onChange={(e) => setOrderId(e.target.value)}
				/>
				<FormInput
					label="User ID / Email"
					value={userId}
					placeholder="player@webshop.com"
					onChange={(e) => setUserId(e.target.value)}
				/>
				<FormInput
					label="Item / Bundle SKU"
					value={itemSku}
					placeholder="sword_01"
					onChange={(e) => setItemSku(e.target.value)}
				/>
				<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
					<FormInput
						label="Amount"
						type="number"
						value={amount}
						onChange={(e) => setAmount(e.target.value)}
					/>
					<FormInput
						label="Currency"
						value={currency}
						onChange={(e) => setCurrency(e.target.value)}
					/>
				</div>
				<FormInput
					label="16-Digit Reference Number"
					value={cardNumber}
					placeholder="16 digits"
					onChange={(e) => setCardNumber(e.target.value)}
				/>
				<div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
					<Button variant="secondary" disabled={busy} onClick={() => void handleGenerateCard()}>
						Generate 16-Digit Card
					</Button>
					<Button variant="secondary" disabled={busy} onClick={() => void handleInitiateToken()}>
						Initiate Token
					</Button>
					<Button variant="primary" disabled={busy} onClick={() => void handlePay()}>
						Pay Order
					</Button>
					<Button variant="secondary" disabled={busy} onClick={() => void handleCheckStatus()}>
						Check Status
					</Button>
				</div>
				{statusMsg && (
					<p style={{ margin: 0, fontSize: "13px", color: "#15803d", fontWeight: 500 }}>
						{statusMsg}
					</p>
				)}
				{errorMsg && <p className="crudFormError">{errorMsg}</p>}
				{history.length > 0 && (
					<div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "8px" }}>
						<strong style={{ fontSize: "12px", color: "#374151" }}>
							Payment Status History
						</strong>
						<ul style={{ margin: "6px 0 0", paddingLeft: "16px", fontSize: "12px", color: "#4b5563" }}>
							{history.map((entry, idx) => (
								<li key={idx}>
									<b>{entry.status}</b>: {entry.message}
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</AdminPopup>
	);
}

import { axiosmaininst } from "../coreConfig";
import {
	getAllTransactions,
	getTransactionDetails,
	updateTransactionStatus,
	txnGenerateCard,
	txnCreatePaymentToken,
	txnPay,
	txnPaymentStatus,
} from "../endPoints";

export async function get_all_transactions(params = {}) {
	try {
		const res = await axiosmaininst.get(getAllTransactions, { params });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_transaction_details(order_id: string) {
	try {
		const res = await axiosmaininst.post(getTransactionDetails, { order_id });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function update_transaction_status(payload: { order_id: string; status: string }) {
	try {
		const res = await axiosmaininst.patch(updateTransactionStatus, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function generate_payment_card() {
	try {
		const res = await axiosmaininst.get(txnGenerateCard);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function create_payment_token(payload: {
	order_id?: string;
	user_id: string;
	game_xsolla_id: string;
	item_sku: string;
	item_type?: string;
	amount?: number;
	currency?: string;
}) {
	try {
		const res = await axiosmaininst.post(txnCreatePaymentToken, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function process_internal_payment(payload: {
	order_id?: string;
	user_id?: string;
	game_xsolla_id?: string;
	item_sku?: string;
	item_type?: string;
	amount?: number;
	currency?: string;
	card_number: string;
}) {
	try {
		const res = await axiosmaininst.post(txnPay, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_payment_status(order_id: string) {
	try {
		const res = await axiosmaininst.get(
			`${txnPaymentStatus}/${encodeURIComponent(order_id)}`
		);
		return res;
	} catch (error) {
		return error.response;
	}
}

import { axiosmaininst } from "../coreConfig";
import {
	getAllTransactions,
	getTransactionDetails,
	updateTransactionStatus,
} from "../endPoints";

export async function get_all_transactions(params = {}) {
	try {
		const res = await axiosmaininst.get(getAllTransactions, { params });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_transaction_details(order_id) {
	try {
		const res = await axiosmaininst.post(getTransactionDetails, { order_id });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function update_transaction_status(payload) {
	try {
		const res = await axiosmaininst.patch(updateTransactionStatus, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

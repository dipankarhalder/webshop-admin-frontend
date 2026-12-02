import { axiosmaininst } from "../coreConfig";
import { ensureGameId } from "../../components/config/coreFunc";
import {
	getAllVirtualCurrency,
	addVirtualCurrency,
	getVirtualCurrency,
	uploadCurrencyImage,
	deleteCurrencyImage,
} from "../endPoints";

export async function get_all_virtual_currencies(payload: { game_xsolla_id?: string; [key: string]: unknown } = {}) {
	try {
		const gameId = payload?.game_xsolla_id || (await ensureGameId());
		if (!gameId) {
			return { status: 200, data: { status: 1, data: { items: [] } } };
		}
		const res = await axiosmaininst.post(getAllVirtualCurrency, {
			...payload,
			game_xsolla_id: String(gameId),
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_virtual_currency(payload) {
	try {
		const res = await axiosmaininst.post(getVirtualCurrency, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function add_virtual_currency(payload) {
	try {
		const res = await axiosmaininst.post(addVirtualCurrency, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function upload_currency_image(payload: FormData) {
	try {
		const res = await axiosmaininst.post(uploadCurrencyImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function delete_currency_image(filename: string) {
	try {
		const res = await axiosmaininst.delete(
			`${deleteCurrencyImage}/${encodeURIComponent(filename)}`
		);
		return res;
	} catch (error) {
		return error.response;
	}
}

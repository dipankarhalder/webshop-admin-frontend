import { axiosmaininst } from "../coreConfig";
import {
	getAllVirtualCurrency,
	addVirtualCurrency,
	getVirtualCurrency,
	uploadCurrencyImage,
} from "../endPoints";

export async function get_all_virtual_currencies() {
	let logGameId;
	if (typeof window !== "undefined") {
		logGameId = JSON.parse(localStorage.getItem("gameId"));
	}

	try {
		const res = await axiosmaininst.post(getAllVirtualCurrency, { game_xsolla_id: logGameId?.value });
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

export async function upload_currency_image(payload) {
	try {
		const res = await axiosmaininst.post(uploadCurrencyImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

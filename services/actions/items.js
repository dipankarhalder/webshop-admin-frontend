import { axiosmaininst } from "../coreConfig";
import {
	getAllItems,
	addVirtualItem,
	getvItem,
	updateItem,
	uploadItemImage,
} from "../endPoints";

export async function get_all_items_data() {
	let logGameId;
	if (typeof window !== "undefined") {
		logGameId = JSON.parse(localStorage.getItem("gameId"));
	}

	try {
		const res = await axiosmaininst.post(getAllItems, {
			game_xsolla_id: logGameId?.value,
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_single_item(payload) {
	try {
		const res = await axiosmaininst.post(getvItem, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function add_virtual_item(payload) {
	try {
		const res = await axiosmaininst.post(addVirtualItem, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function update_virtual_item(payload) {
	try {
		const res = await axiosmaininst.post(updateItem, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function upload_item_image(payload) {
	try {
		const res = await axiosmaininst.post(uploadItemImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

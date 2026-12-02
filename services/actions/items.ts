import { axiosmaininst } from "../coreConfig";
import { ensureGameId } from "../../components/config/coreFunc";
import {
	getAllItems,
	addVirtualItem,
	getvItem,
	updateItem,
	uploadItemImage,
	deleteItemImage,
} from "../endPoints";

export async function get_all_items_data(payload: { game_xsolla_id?: string; [key: string]: unknown } = {}) {
	try {
		const gameId = payload?.game_xsolla_id || (await ensureGameId());
		if (!gameId) {
			return { status: 200, data: { status: 1, data: { items: [] } } };
		}
		const res = await axiosmaininst.post(getAllItems, {
			...payload,
			game_xsolla_id: String(gameId),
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

export async function upload_item_image(payload: FormData) {
	try {
		const res = await axiosmaininst.post(uploadItemImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function delete_item_image(filename: string) {
	try {
		const res = await axiosmaininst.delete(
			`${deleteItemImage}/${encodeURIComponent(filename)}`
		);
		return res;
	} catch (error) {
		return error.response;
	}
}

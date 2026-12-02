import { axiosmaininst } from "../coreConfig";
import { ensureGameId } from "../../components/config/coreFunc";
import {
	getAllBundles,
	getDetails,
	addBundle,
	updateBundle,
	uploadBundleImage,
	deleteBundleImage,
} from "../endPoints";

export async function get_all_bundle_items(payload: { game_xsolla_id?: string; [key: string]: unknown } = {}) {
	try {
		const gameId = payload?.game_xsolla_id || (await ensureGameId());
		if (!gameId) {
			return { status: 200, data: { status: 1, data: { items: [] } } };
		}
		const res = await axiosmaininst.post(getAllBundles, {
			...payload,
			game_xsolla_id: String(gameId),
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_bundle_details(itemSku: string, gameXsollaId?: string) {
	try {
		const gameId = gameXsollaId || (await ensureGameId());
		const res = await axiosmaininst.post(getDetails, {
			game_xsolla_id: gameId ? String(gameId) : "",
			bundle_sku: itemSku,
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function add_bundle_item(payload) {
	try {
		const res = await axiosmaininst.post(addBundle, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function update_bundle_item(payload) {
	try {
		const res = await axiosmaininst.post(updateBundle, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function upload_bundle_image(payload: FormData) {
	try {
		const res = await axiosmaininst.post(uploadBundleImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function delete_bundle_image(filename: string) {
	try {
		const res = await axiosmaininst.delete(
			`${deleteBundleImage}/${encodeURIComponent(filename)}`
		);
		return res;
	} catch (error) {
		return error.response;
	}
}

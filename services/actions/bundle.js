import { axiosmaininst } from "../coreConfig";
import {
	getAllBundles,
	getDetails,
	addBundle,
	updateBundle,
	uploadBundleImage,
} from "../endPoints";

export async function get_all_bundle_items() {
	let logGameId;
	if (typeof window !== "undefined") {
		logGameId = JSON.parse(localStorage.getItem("gameId"));
	}

	try {
		const res = await axiosmaininst.post(getAllBundles, { game_xsolla_id: logGameId?.value });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_bundle_details(itemSku) {
	let logGameId;
	if (typeof window !== "undefined") {
		logGameId = JSON.parse(localStorage.getItem("gameId"));
	}

	try {
		const res = await axiosmaininst.post(getDetails, {
			game_xsolla_id: logGameId?.value,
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

export async function upload_bundle_image(payload) {
	try {
		const res = await axiosmaininst.post(uploadBundleImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

import { axiosmaininst } from "../coreConfig";
import {
	getAllGames,
	getGameById,
	addGame,
	syncGames,
	singleImage,
	userList,
	multipleImage,
	updateImage,
	deleteGameImage,
} from "../endPoints";

export async function get_all_game_items(params = {}) {
	try {
		const res = await axiosmaininst.get(getAllGames, { params });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_game_by_id(game_xsolla_id) {
	try {
		const res = await axiosmaininst.post(getGameById, { game_xsolla_id });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function add_game_item(payload) {
	try {
		const res = await axiosmaininst.post(addGame, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function sync_game_items() {
	try {
		const res = await axiosmaininst.get(syncGames);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function upload_single_image(payload) {
	try {
		const res = await axiosmaininst.post(singleImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function upload_multiple_image(payload) {
	try {
		const res = await axiosmaininst.post(multipleImage, payload, {
			headers: { "Content-Type": "multipart/form-data" },
		});
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function delete_game_image(filename: string) {
	try {
		const res = await axiosmaininst.delete(
			`${deleteGameImage}/${encodeURIComponent(filename)}`
		);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_all_userlist(params = {}) {
	try {
		const res = await axiosmaininst.get(userList, { params });
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function upload_game_images(payload) {
	try {
		const res = await axiosmaininst.post(updateImage, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

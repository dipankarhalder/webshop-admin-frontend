import { axiosmaininst } from "../coreConfig";
import {
	getAllUsers,
	getUserByIdOrEmail,
	addUser,
	updateUser,
	userSignup,
	userSignin,
} from "../endPoints";

export async function get_all_users_list(params = {}) {
	try {
		const res = await axiosmaininst.post(getAllUsers, params);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function get_user_details(payload: { id?: string; email?: string }) {
	try {
		const res = await axiosmaininst.post(getUserByIdOrEmail, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function add_user_item(payload) {
	try {
		const res = await axiosmaininst.post(addUser, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function update_user_item(payload) {
	try {
		const res = await axiosmaininst.patch(updateUser, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function user_signup(payload: {
	email: string;
	username: string;
	password: string;
}) {
	try {
		const res = await axiosmaininst.post(userSignup, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

export async function user_signin(payload: { email: string; password: string }) {
	try {
		const res = await axiosmaininst.post(userSignin, payload);
		return res;
	} catch (error) {
		return error.response;
	}
}

import { axiosmaininst } from "../coreConfig";
import { ensureGameId } from "../../components/config/coreFunc";
import { getAllAttribute, getAttribute, addAttribute, addAttrValue, allAttrItems } from "../endPoints";

export async function get_all_attribute_items(payload: { game_xsolla_id?: string; [key: string]: unknown } = {}) {
    try {
        const gameId = payload?.game_xsolla_id || (await ensureGameId());
        if (!gameId) {
            return { status: 200, data: { status: 1, data: [] } };
        }
        const res = await axiosmaininst.post(getAllAttribute, {
            ...payload,
            game_xsolla_id: String(gameId),
        });
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function get_attributes_items(payload) {
    try {
        const res = await axiosmaininst.post(allAttrItems, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function get_single_attribute(payload) {
    try {
        const res = await axiosmaininst.post(getAttribute, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function add_attributes(payload) {
    try {
        const res = await axiosmaininst.post(addAttribute, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

export const add_attribute_item = add_attributes;

export async function add_attr_value(payload) {
    try {
        const res = await axiosmaininst.post(addAttrValue, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

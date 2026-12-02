import { axiosmaininst } from "../coreConfig";
import { ensureGameId } from "../../components/config/coreFunc";
import {
    getGlobalCategory,
    viewGlobalCategory,
    addGlobalCategory,
    getOnlyCategories,
    categoryValueAdd
} from "../endPoints";

export async function get_all_global_category(payload: { game_xsolla_id?: string; [key: string]: unknown } = {}) {
    try {
        const gameId = payload?.game_xsolla_id || (await ensureGameId());
        if (!gameId) {
            return { status: 200, data: { status: 1, data: [] } };
        }
        const res = await axiosmaininst.post(getGlobalCategory, {
            ...payload,
            game_xsolla_id: String(gameId),
        });
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function view_global_category(attributeExternalId: string, gameXsollaId?: string) {
    try {
        const gameId = gameXsollaId || (await ensureGameId());
        const res = await axiosmaininst.post(viewGlobalCategory, {
            game_xsolla_id: gameId ? String(gameId) : "",
            attribute_external_id: attributeExternalId,
        });
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function add_global_category(payload: {
    game_xsolla_id: string;
    external_id: string;
    attribute_name: string;
}) {
    try {
        const res = await axiosmaininst.post(addGlobalCategory, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function get_only_category(payload: { game_xsolla_id?: string; [key: string]: unknown } = {}) {
    try {
        const gameId = payload?.game_xsolla_id || (await ensureGameId());
        if (!gameId) {
            return { status: 200, data: { status: 1, data: [] } };
        }
        const res = await axiosmaininst.post(getOnlyCategories, {
            limit: 100,
            ...payload,
            game_xsolla_id: String(gameId),
        });
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function set_value_in_category(payload: {
    attribute_external_id: string;
    values: Array<{ external_id: string; value: string }>;
}) {
    try {
        const res = await axiosmaininst.post(categoryValueAdd, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}
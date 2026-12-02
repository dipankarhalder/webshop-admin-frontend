import { axiosmaininst } from "../coreConfig";
import {
    getGlobalCategory,
    viewGlobalCategory,
    addGlobalCategory,
    getOnlyCategories,
    categoryValueAdd
} from "../endPoints";

export async function get_all_global_category() {
    try {
        const res = await axiosmaininst.get(getGlobalCategory);
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function view_global_category(categoryId) {
    try {
        const res = await axiosmaininst.post(viewGlobalCategory, { category_id: categoryId });
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function add_global_category(payload) {
    try {
        const res = await axiosmaininst.post(addGlobalCategory, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function get_only_category() {
    try {
        const res = await axiosmaininst.get(getOnlyCategories);
        return res;
    } catch (error) {
        return error.response;
    }
}

export async function set_value_in_category(payload) {
    try {
        const res = await axiosmaininst.post(categoryValueAdd, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}
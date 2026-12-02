import { axiosmaininst } from "../coreConfig";
import {
	editGame,
	softDeleteGame,
	deleteGame,
	editAttribute,
	softDeleteAttribute,
	deleteAttribute,
	softDeleteItem,
	deleteItem,
	softDeleteBundle,
	deleteBundle,
	editVirtualCurrency,
	softDeleteCurrency,
	deleteCurrency,
	softDeleteTransaction,
	deleteTransaction,
	softDeleteUser,
	deleteUser,
} from "../endPoints";

const safeCall = async (fn) => {
	try {
		return await fn();
	} catch (error) {
		return error.response;
	}
};

export const edit_game_item = (payload) => safeCall(() => axiosmaininst.patch(editGame, payload));
export const soft_delete_game_item = (id) => safeCall(() => axiosmaininst.patch(softDeleteGame, { id }));
export const delete_game_item = (id) => safeCall(() => axiosmaininst.delete(`${deleteGame}/${encodeURIComponent(id)}`));

export const edit_attribute_item = (payload) => safeCall(() => axiosmaininst.patch(editAttribute, payload));
export const soft_delete_attribute_item = (id) => safeCall(() => axiosmaininst.patch(softDeleteAttribute, { id }));
export const delete_attribute_item = (id) => safeCall(() => axiosmaininst.delete(`${deleteAttribute}/${encodeURIComponent(id)}`));

export const soft_delete_virtual_item = (id) => safeCall(() => axiosmaininst.patch(softDeleteItem, { id }));
export const delete_virtual_item = (id) => safeCall(() => axiosmaininst.delete(`${deleteItem}/${encodeURIComponent(id)}`));

export const soft_delete_bundle_item = (id) => safeCall(() => axiosmaininst.patch(softDeleteBundle, { id }));
export const delete_bundle_item = (id) => safeCall(() => axiosmaininst.delete(`${deleteBundle}/${encodeURIComponent(id)}`));

export const edit_virtual_currency = (payload) => safeCall(() => axiosmaininst.patch(editVirtualCurrency, payload));
export const soft_delete_currency_item = (id) => safeCall(() => axiosmaininst.patch(softDeleteCurrency, { id }));
export const delete_currency_item = (id) => safeCall(() => axiosmaininst.delete(`${deleteCurrency}/${encodeURIComponent(id)}`));

export const soft_delete_transaction_item = (id) => safeCall(() => axiosmaininst.patch(softDeleteTransaction, { id }));
export const delete_transaction_item = (id) => safeCall(() => axiosmaininst.delete(`${deleteTransaction}/${encodeURIComponent(id)}`));

export const soft_delete_user_item = (id) => safeCall(() => axiosmaininst.patch(softDeleteUser, { id }));
export const delete_user_item = (id) => safeCall(() => axiosmaininst.delete(`${deleteUser}/${encodeURIComponent(id)}`));

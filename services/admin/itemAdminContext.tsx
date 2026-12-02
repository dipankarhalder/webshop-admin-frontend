import { LISTITEMS } from "@/config/coreRoute";
import { useToast } from "@/useHooks/useToast";
import { useState, createContext } from "react";
import { openPopupSuccess, getGameId } from "@/config/coreFunc";
import {
	get_all_items_data,
	add_virtual_item,
	get_single_item,
	update_virtual_item,
} from "@/actions/items";

export const ItemsAdminContext = createContext<Record<string, any>>({});
export const ItemsAdminProvider = (props) => {
	const idGame = getGameId();
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

	const [successPopup, setSuccessPopup] = useState(false);
	const [warningMsg, setWarningMsg] = useState(false);
	const [isLoadItems, setIsLoadItems] = useState(false);
	const [listItems, setListItems] = useState(null);
	const [singleItem, setSingleItem] = useState(null);
	const [isLoadSingle, setIsLoadSingle] = useState(false);
	const [loadBtn, setLoadBtn] = useState(false);
	const [sortName, setSortName] = useState(true);
	const [sortStatus, setSortStatus] = useState(true);

	const toggleWarningMsg = () => {
		setWarningMsg(!warningMsg);
	};

	const getAllItems = () => {
		get_all_items_data().then((res) => {
			if (res.status === 200) {
				setListItems(res.data.data.items);
				setIsLoadItems(true);
			}
		});
	};

	const getSignleItemItem = (payload) => {
		get_single_item({
			item_sku: payload,
			game_xsolla_id: idGame.value,
		}).then((res) => {
			if (res.status === 200) {
				setSingleItem(res.data.data);
				setIsLoadSingle(true);
			}
		});
	};

	const addVirtualItemData = (payload) => {
		setLoadBtn(true);
		add_virtual_item(payload).then((res) => {
			if (res.status === 200) {
				toggleWarningMsg();
				openPopupSuccess(setSuccessPopup, LISTITEMS);
				setLoadBtn(false);
			} else {
				toggleWarningMsg();
				openToast();
				isToastMessage(res.data.message);
				setLoadBtn(false);
			}
		});
	};

	const updateVirtualItemData = (payload) => {
		setLoadBtn(true);
		update_virtual_item(payload).then((res) => {
			if (res.status === 200) {
				toggleWarningMsg();
				openPopupSuccess(setSuccessPopup, LISTITEMS);
				setLoadBtn(false);
			} else {
				toggleWarningMsg();
				openToast();
				isToastMessage(res.data.message);
				setLoadBtn(false);
			}
		});
	};

	const filterByName = () => {
		setSortName(!sortName);
		setListItems(
			[...listItems].sort((a, b) =>
				sortName ? a.name.en.localeCompare(b.name.en) : b.name.en.localeCompare(a.name.en)
			)
		);
	};

	const filterByStatus = () => {
		setSortStatus(!sortStatus);
		setListItems(
			[...listItems].sort((a, b) =>
				sortStatus
					? a.is_enabled === b.is_enabled
						? 0
						: a.is_enabled
						? -1
						: 1
					: a.is_enabled === b.is_enabled
					? 0
					: a.is_enabled
					? 1
					: -1
			)
		);
	};

	return (
		<ItemsAdminContext.Provider
			value={{
				sortName,
				sortStatus,
				toastMessage,
				toastOpen,
				listItems,
				isLoadItems,
				successPopup,
				loadBtn,
				singleItem,
				isLoadSingle,
				warningMsg,
				getAllItems,
				addVirtualItemData,
				closeToast,
				getSignleItemItem,
				filterByName,
				filterByStatus,
				toggleWarningMsg,
				updateVirtualItemData,
			}}
			{...props}
		/>
	);
};

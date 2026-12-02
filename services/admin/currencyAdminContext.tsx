import { useState, createContext } from "react";
import { useToast } from "@/useHooks/useToast";
import { CURRENCIES } from "@/config/coreRoute";
import { openPopupSuccess, getGameId } from "@/config/coreFunc";
import {
	get_all_virtual_currencies,
	add_virtual_currency,
	get_virtual_currency,
} from "@/actions/currency";

export const CurrencyAdminContext = createContext<Record<string, any>>({});
export const CurrencyAdminProvider = (props) => {
	const idGame = getGameId();
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

	const [successPopup, setSuccessPopup] = useState(false);
	const [warningMsg, setWarningMsg] = useState(false);
	const [isLoadCurrency, setIsLoadCurrency] = useState(false);
	const [listCurrency, setListCurrency] = useState(null);
	const [singleCurrency, setSingleCurrency] = useState(null);
	const [isLoadSingle, setIsLoadSingle] = useState(false);
	const [loadBtn, setLoadBtn] = useState(false);
	const [sortName, setSortName] = useState("ascending");
	const [sortSku, setSortSku] = useState("ascSku");
	const [sortStatus, setSortStatus] = useState("active");

	const toggleWarningMsg = () => {
		setWarningMsg(!warningMsg);
	};

	const getDataVirtualCurrency = () => {
		get_all_virtual_currencies().then((res) => {
			if (res.status === 200) {
				setListCurrency(res.data.data.items);
				setIsLoadCurrency(true);
			}
		});
	};

	const getSignleCurrencyCurrency = (payload) => {
		get_virtual_currency({
			currency_sku: payload,
			game_xsolla_id: idGame.value,
		}).then((res) => {
			if (res.status === 200) {
				setSingleCurrency(res.data.data);
				setIsLoadSingle(true);
			}
		});
	};

	const addVirtualCurrencyData = (payload) => {
		setLoadBtn(true);
		add_virtual_currency(payload).then((res) => {
			if (res.status === 200) {
				toggleWarningMsg();
				openPopupSuccess(setSuccessPopup, CURRENCIES);
				setLoadBtn(false);
			} else {
				toggleWarningMsg();
				openToast();
				isToastMessage(res.data.message);
				setLoadBtn(false);
			}
		});
	};

	const filterByName = (statusItem) => {
		sortName === "ascending" ? setSortName("descending") : setSortName("ascending");
		setListCurrency(
			[...listCurrency].sort((a, b) =>
				statusItem === "ascending"
					? a.name.en === b.name.en
						? 0
						: a.name.en
						? -1
						: 1
					: a.name.en === b.name.en
					? 0
					: a.name.en
					? 1
					: -1
			)
		);
	};

	const filterBySku = (statusItem) => {
		sortSku === "ascSku" ? setSortSku("descSku") : setSortSku("ascSku");
		setListCurrency(
			[...listCurrency].sort((a, b) =>
				statusItem === "ascSku"
					? a.sku === b.sku
						? 0
						: a.sku
						? -1
						: 1
					: a.sku === b.sku
					? 0
					: a.sku
					? 1
					: -1
			)
		);
	};

	const filterByStatus = (statusItem) => {
		sortStatus === "active" ? setSortStatus("inactive") : setSortStatus("active");
		setListCurrency(
			[...listCurrency].sort((a, b) =>
				statusItem === "active"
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
		<CurrencyAdminContext.Provider
			value={{
				sortSku,
				sortName,
				toastMessage,
				toastOpen,
				listCurrency,
				isLoadCurrency,
				successPopup,
				loadBtn,
				singleCurrency,
				isLoadSingle,
				sortStatus,
				warningMsg,
				closeToast,
				filterByName,
				filterBySku,
				filterByStatus,
				getDataVirtualCurrency,
				addVirtualCurrencyData,
				getSignleCurrencyCurrency,
				toggleWarningMsg,
			}}
			{...props}
		/>
	);
};

import { useState, createContext } from "react";
import { useToast } from "@/useHooks/useToast";
import { LISTBUNDLES } from "@/config/coreRoute";
import { openPopupSuccess } from "@/config/coreFunc";
import {
	get_all_bundle_items,
	get_bundle_details,
	add_bundle_item,
	update_bundle_item,
} from "@/actions/bundle";

export const BundleAdminContext = createContext<Record<string, any>>({});
export const BundleAdminProvider = (props) => {
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

	const [successPopup, setSuccessPopup] = useState(false);
	const [warningMsg, setWarningMsg] = useState(false);
	const [isLoadBundle, setIsLoadBundle] = useState(false);
	const [listBundles, setListBundles] = useState(null);
	const [isLoadBundleDetails, setIsLoadBundleDetails] = useState(false);
	const [detailsBundles, setDetailsBundles] = useState(null);
	const [loadBtn, setLoadBtn] = useState(false);

	const toggleWarningMsg = () => {
		setWarningMsg(!warningMsg);
	};

	const getAllBundle = () => {
		get_all_bundle_items().then((res) => {
			if (res.status === 200) {
				setListBundles(res.data);
				setIsLoadBundle(true);
			}
		});
	};

	const getDetailsBundle = (itemSku) => {
		get_bundle_details(itemSku).then((res) => {
			if (res.status === 200) {
				setDetailsBundles(res.data.data);
				setIsLoadBundleDetails(true);
			}
		});
	};

	const addBundleData = (payload) => {
		setLoadBtn(true);
		add_bundle_item(payload).then((res) => {
			if (res.status === 200) {
				toggleWarningMsg();
				openPopupSuccess(setSuccessPopup, LISTBUNDLES);
				setLoadBtn(false);
			} else {
				openToast();
				isToastMessage(res.data.message);
				setLoadBtn(false);
			}
		});
	};

	const updateBundleItem = (payload) => {
		setLoadBtn(true);
		update_bundle_item(payload).then((res) => {
			if (res.status === 200) {
				toggleWarningMsg();
				openPopupSuccess(setSuccessPopup, LISTBUNDLES);
				setLoadBtn(false);
			} else {
				openToast();
				isToastMessage(res.data.message);
				setLoadBtn(false);
			}
		});
	};

	return (
		<BundleAdminContext.Provider
			value={{
				toastMessage,
				toastOpen,
				listBundles,
				isLoadBundle,
				isLoadBundleDetails,
				detailsBundles,
				successPopup,
				loadBtn,
				warningMsg,
				getAllBundle,
				getDetailsBundle,
				addBundleData,
				closeToast,
				toggleWarningMsg,
				updateBundleItem,
			}}
			{...props}
		/>
	);
};

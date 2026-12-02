import Router from "next/router";
import { useToast } from "@/useHooks/useToast";
import { GAMES } from "@/config/coreRoute";
import { useState, createContext } from "react";
import {
	get_all_game_items,
	upload_single_image,
	upload_multiple_image,
	upload_game_images,
	get_all_userlist,
} from "@/actions/game";

export const GameAdminContext = createContext<Record<string, any>>({});
export const GameAdminProvider = (props) => {
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

	const [loadBtn, setLoadBtn] = useState(false);
	const [isLoadGames, setIsLoadGames] = useState(false);
	const [listGames, setListGames] = useState(null);
	const [sortName, setSortName] = useState("ascending");
	const [sortId, setSortId] = useState("idAsc");
	const [sortStatus, setSortStatus] = useState("active");
	const [filtName, setFiltName] = useState("nameAsc");
	const [isLoadUserList, setIsLoadUserList] = useState(false);
	const [listUserList, setListUserList] = useState(null);
	const [warningMsg, setWarningMsg] = useState(false);
	const [msgType, setMsgType] = useState("success");
	const [storeSingelItem, setStoreSingelItem] = useState(null);
	const [storeMultilItem, setStoreMultiItem] = useState([]);

	const toggleWarningMsg = () => {
		setWarningMsg(!warningMsg);
	};

	const getAllGames = () => {
		get_all_game_items().then((res) => {
			if (res.status === 200) {
				setListGames(res.data.data);
				setIsLoadGames(true);
			}
		});
	};

	const uploadSingleImageItem = (payload) => {
		upload_single_image(payload).then((res) => {
			if (res.status === 200) {
				openToast();
				setMsgType("success");
				isToastMessage("Image successfully uploaded.");
				setStoreSingelItem(res.data.data);
			} else {
				openToast();
				setMsgType("error");
				isToastMessage("Something went wrong, Please try again.");
			}
		});
	};

	const uploadMultipleImageItem = (payload) => {
		upload_multiple_image(payload).then((res) => {
			if (res.status === 200) {
				openToast();
				setMsgType("success");
				isToastMessage("Image successfully uploaded.");
				setStoreMultiItem(res.data.data);
			} else {
				openToast();
				setMsgType("error");
				isToastMessage("Something went wrong, Please try again.");
			}
		});
	};

	const uploadFinalImageItem = (idGame) => {
		setLoadBtn(true);
		const payload = {
			game_xsolla_id: idGame,
			game_banner_image: storeSingelItem,
			home_slider_images: storeMultilItem,
		};
		upload_game_images(payload).then((res) => {
			if (res.status === 200) {
				openToast();
				setLoadBtn(false);
				toggleWarningMsg();
				setMsgType("success");
				isToastMessage("Image successfully uploaded.");
				setTimeout(() => {
					Router.push(GAMES);
				}, 2000);
			} else {
				openToast();
				setMsgType("error");
				toggleWarningMsg();
				isToastMessage("Something went wrong, Please try again.");
				setLoadBtn(false);
			}
		});
	};

	const filterByName = (statusItem) => {
		sortName === "ascending" ? setSortName("descending") : setSortName("ascending");
		setListGames(
			[...listGames].sort((a, b) =>
				statusItem === "ascending"
					? a.game_xsolla_name === b.game_xsolla_name
						? 0
						: a.game_xsolla_name
						? -1
						: 1
					: a.game_xsolla_name === b.game_xsolla_name
					? 0
					: a.game_xsolla_name
					? 1
					: -1
			)
		);
	};

	const filterById = (statusItem) => {
		sortId === "idAsc" ? setSortId("idDsc") : setSortId("idAsc");
		setListGames(
			[...listGames].sort((a, b) =>
				statusItem === "idAsc"
					? a.game_xsolla_id === b.game_xsolla_id
						? 0
						: a.game_xsolla_id
						? -1
						: 1
					: a.game_xsolla_id === b.game_xsolla_id
					? 0
					: a.game_xsolla_id
					? 1
					: -1
			)
		);
	};

	const filterByStatus = (statusItem) => {
		sortStatus === "active" ? setSortStatus("inactive") : setSortStatus("active");
		setListGames(
			[...listGames].sort((a, b) =>
				statusItem === "active"
					? a.game_xsolla_status === b.game_xsolla_status
						? 0
						: a.game_xsolla_status
						? -1
						: 1
					: a.game_xsolla_status === b.game_xsolla_status
					? 0
					: a.game_xsolla_status
					? 1
					: -1
			)
		);
	};

	const getAllUser = (params = {}) => {
		get_all_userlist(params).then((res) => {
			if (res?.status === 200) {
				setListUserList(res.data?.data || []);
				setIsLoadUserList(true);
			}
		});
	};

	const filtByName = (statusItem) => {
		filtName === "nameAsc" ? setFiltName("nameDsc") : setFiltName("nameAsc");
		setListUserList(
			[...(listUserList || [])].sort((a, b) => {
				const nameA = (a.username || a.user_first_name || "").toLowerCase();
				const nameB = (b.username || b.user_first_name || "").toLowerCase();
				return statusItem === "nameAsc"
					? nameA.localeCompare(nameB)
					: nameB.localeCompare(nameA);
			})
		);
	};

	return (
		<GameAdminContext.Provider
			value={{
				listGames,
				isLoadGames,
				sortName,
				sortStatus,
				sortId,
				toastMessage,
				toastOpen,
				isLoadUserList,
				listUserList,
				filtName,
				warningMsg,
				loadBtn,
				msgType,
				closeToast,
				getAllGames,
				filterByName,
				filterByStatus,
				filterById,
				getAllUser,
				filtByName,
				toggleWarningMsg,
				uploadSingleImageItem,
				uploadMultipleImageItem,
				uploadFinalImageItem,
			}}
			{...props}
		/>
	);
};

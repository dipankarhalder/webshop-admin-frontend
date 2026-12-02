import Router from "next/router";

export const setToStorage = (key, value) => {
	if (typeof window !== "undefined") {
		localStorage.setItem(key, value);
	}
};

export const redirectToLogin = async () => {
	if (typeof window === "undefined") return;
	const { getAccessToken } = await import("../../services/tokenStore");
	const { refreshMemoryAccessToken } = await import("../../services/coreConfig");
	let token = getAccessToken();
	if (!token) {
		token = (await refreshMemoryAccessToken()) || "";
	}
	if (!token) {
		window.location.href = "/login";
	}
};

export const getGameId = () => {
	if (typeof window === "undefined") return null;
	try {
		const raw = localStorage.getItem("gameId");
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
};

export const ensureGameId = async () => {
	const existing = getGameId();
	if (existing?.value) return String(existing.value);
	if (typeof window === "undefined") return null;
	try {
		const { axiosmaininst } = await import("../../services/coreConfig");
		const { getAllGames } = await import("../../services/endPoints");
		const res = await axiosmaininst.get(getAllGames);
		const list = res?.data?.data || [];
		if (Array.isArray(list) && list.length > 0) {
			const first = list[0];
			const option = {
				value: String(first.game_xsolla_id),
				label: first.game_xsolla_name || String(first.game_xsolla_id),
			};
			localStorage.setItem("gameId", JSON.stringify(option));
			return option.value;
		}
	} catch {
		return null;
	}
	return null;
};

export const replaceString = (valString) => {
	return valString.replace(" ", "_");
};

export const openPopupSuccess = (setSuccessPopup, routers) => {
	setSuccessPopup(true);
	setTimeout(() => {
		Router.push(routers);
		setSuccessPopup(false);
	}, 2000);
};

export const imagePlaceholder = (size, imgName) => {
	const placeholderImg = `https://ui-avatars.com/api/?format=svg&size=${size}&background=000000&font-size=0.40&color=ffffff&name=${imgName}`;
	return placeholderImg;
};

export const configGetHeader = (payload) => {
	const headerGetPayload = {
		method: "GET",
		headers: {
			"Content-Type": "application/json",
			Authorization: payload,
		},
	};
	return headerGetPayload;
};

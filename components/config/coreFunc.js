import Router from "next/router";

export const setToStorage = (key, value) => {
	if (typeof window !== "undefined") {
		localStorage.setItem(key, value);
	}
};

export const redirectToLogin = () => {
	let findToken;
	if (typeof window !== "undefined") {
		findToken = localStorage.getItem("token");
	}

	if (!findToken) {
		window.location.href = "/login";
	}
};

export const getGameId = () => {
	let gameId;
	if (typeof window !== "undefined") {
		gameId = JSON.parse(localStorage.getItem("gameId"));
	}
	return gameId;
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

import Router from "next/router";
import { createContext, useState } from "react";
import { auth_signin, auth_signout, auth_check_admin_valid } from "@/actions/auth";
import { get_all_game_items } from "@/actions/game";
import { useToast } from "@/hooks/useToast";
import { clearAccessToken, setAccessToken } from "../tokenStore";
import { ADMINLOGIN, DASHBOARD } from "@/config/coreRoute";

export const AuthAdminContext = createContext<Record<string, any>>({});
export const AuthAdminProvider = (props) => {
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

	const [isLogin, setIsLogin] = useState(false);
	const handle_signin = (payload) => {
		setIsLogin(true);
		auth_signin(payload).then((res) => {
			const accessToken = res?.data?.data?.accessToken || res?.data?.data?.token;

			if (res?.status === 200 && accessToken) {
				setAccessToken(accessToken);
				Router.push(DASHBOARD);
				setIsLogin(false);
			} else {
				openToast();
				isToastMessage(
					res?.data?.message ||
					"Oops, the credentials you entered were invalid. Please try again."
				);
				setIsLogin(false);
			}
		});
	};

	const [isLoadUserInfo, setIsLoadUserInfo] = useState(false);
	const [userInfo, setUserInfo] = useState(null);
	const handle_valid_user = () => {
		auth_check_admin_valid().then((res) => {
			if (res?.status === 200) {
				setIsLoadUserInfo(true);
				setUserInfo(res.data.data);
			}
		});
	};

	const handle_signout = async () => {
		await auth_signout();
		clearAccessToken();
		if (typeof window !== "undefined") {
			localStorage.removeItem("gameId");
		}
		Router.push(ADMINLOGIN);
	};

	const [loadGames, setLoadGames] = useState(false);
	const [dropDownGames, setDropDownGames] = useState([]);
	const getDropGames = () => {
		get_all_game_items().then((res) => {
			if (res?.status === 200) {
				const newArrItm = (res.data.data || []).map((item) => ({
					value: item.game_xsolla_id,
					label: item.game_xsolla_name,
				}));
				setDropDownGames(newArrItm);
				setLoadGames(true);
			}
		});
	};

	return (
		<AuthAdminContext.Provider
			value={{
				isLogin,
				userInfo,
				isLoadUserInfo,
				toastMessage,
				toastOpen,
				loadGames,
				dropDownGames,
				closeToast,
				handle_signin,
				handle_valid_user,
				handle_signout,
				getDropGames,
			}}
			{...props}
		/>
	);
};

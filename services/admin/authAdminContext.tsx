import Router from "next/router";
import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { auth_signin, auth_signup, auth_signout, auth_check_admin_valid } from "@/actions/auth";
import { get_all_game_items } from "@/actions/game";
import { useToast } from "@/hooks/useToast";
import { ensureGameId, getGameId } from "@/config/coreFunc";
import { clearAccessToken, setAccessToken } from "../tokenStore";
import { ADMINLOGIN, DASHBOARD } from "@/config/coreRoute";
import type {
	AdminUserInfo,
	AuthAdminContextValue,
	DropdownOption,
	GameOption,
	GameRecord,
	RegisterPayload,
} from "@/types";

export const AuthAdminContext = createContext<AuthAdminContextValue>({} as AuthAdminContextValue);

export const AuthAdminProvider = (props: { children: React.ReactNode }) => {
	const queryClient = useQueryClient();
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

	const [activeGame, setActiveGame] = useState<GameOption | null>(null);
	const [isGameResolved, setIsGameResolved] = useState(false);

	useEffect(() => {
		const stored = getGameId();
		if (stored?.value) {
			setActiveGame({
				value: String(stored.value),
				label: String(stored.label || stored.value),
			});
		}
		setIsGameResolved(true);
	}, []);

	const selectActiveGame = useCallback(
		(game: GameOption) => {
			const normalized: GameOption = {
				value: String(game.value),
				label: String(game.label || game.value),
			};
			if (typeof window !== "undefined") {
				localStorage.setItem("gameId", JSON.stringify(normalized));
			}
			setActiveGame(normalized);
			setIsGameResolved(true);
			void queryClient.invalidateQueries({
				predicate: (query) => query.queryKey[0] !== "auth",
			});
		},
		[queryClient]
	);

	const [isLogin, setIsLogin] = useState(false);
	const handle_signin = useCallback(
		(payload: { admin_email: string; admin_password: string }) => {
			setIsLogin(true);
			auth_signin(payload).then((res) => {
				const accessToken = res?.data?.data?.accessToken || res?.data?.data?.token;

				if (res?.status === 200 && accessToken) {
					setAccessToken(accessToken);
					void queryClient.invalidateQueries({ queryKey: ["auth", "current-admin"] });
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
		},
		[isToastMessage, openToast, queryClient]
	);

	const [isRegistering, setIsRegistering] = useState(false);
	const handle_signup = useCallback(
		(payload: RegisterPayload, setupSecret?: string, isInternalAdmin = false) => {
			setIsRegistering(true);
			return auth_signup(payload, setupSecret).then((res) => {
				const accessToken = res?.data?.data?.accessToken || res?.data?.data?.token;
				if ((res?.status === 201 || res?.status === 200) && accessToken) {
					if (!isInternalAdmin) {
						setAccessToken(accessToken);
						void queryClient.invalidateQueries({ queryKey: ["auth", "current-admin"] });
						Router.push(DASHBOARD);
					}
					setIsRegistering(false);
					return true;
				}
				openToast();
				isToastMessage(
					res?.data?.message ||
						"Unable to register admin user. Please check your details."
				);
				setIsRegistering(false);
				return false;
			});
		},
		[isToastMessage, openToast, queryClient]
	);

	const [userFetchEnabled, setUserFetchEnabled] = useState(false);
	const currentAdminQuery = useQuery<AdminUserInfo | null>({
		queryKey: ["auth", "current-admin"],
		enabled: userFetchEnabled,
		staleTime: 5 * 60 * 1000,
		queryFn: async () => {
			const res = await auth_check_admin_valid();
			if (res?.status !== 200 || !res?.data?.data) {
				return null;
			}
			return res.data.data as AdminUserInfo;
		},
	});

	const handle_valid_user = useCallback(() => {
		setUserFetchEnabled(true);
	}, []);

	const handle_signout = useCallback(async () => {
		await auth_signout();
		clearAccessToken();
		setUserFetchEnabled(false);
		setActiveGame(null);
		queryClient.clear();
		if (typeof window !== "undefined") {
			localStorage.removeItem("gameId");
		}
		Router.push(ADMINLOGIN);
	}, [queryClient]);

	const [gamesFetchEnabled, setGamesFetchEnabled] = useState(false);
	const gamesDropdownQuery = useQuery<DropdownOption[]>({
		queryKey: ["games", "dropdown"],
		enabled: gamesFetchEnabled,
		staleTime: 60 * 1000,
		queryFn: async () => {
			const res = await get_all_game_items({ limit: 100 });
			if (res?.status !== 200) return [];
			const list: GameRecord[] = res.data?.data || [];
			return list.map((item) => ({
				value: String(item.game_xsolla_id),
				label: String(item.game_xsolla_name || item.game_xsolla_id),
			}));
		},
	});

	const getDropGames = useCallback(() => {
		setGamesFetchEnabled(true);
		void queryClient.invalidateQueries({ queryKey: ["games", "dropdown"] });
		if (!activeGame) {
			void ensureGameId().then((resolved) => {
				if (resolved) {
					const stored = getGameId();
					if (stored?.value) {
						setActiveGame({
							value: String(stored.value),
							label: String(stored.label || stored.value),
						});
					}
				}
				setIsGameResolved(true);
			});
		}
	}, [activeGame, queryClient]);

	const value = useMemo<AuthAdminContextValue>(
		() => ({
			isLogin,
			isRegistering,
			userInfo: currentAdminQuery.data ?? null,
			isLoadUserInfo: Boolean(currentAdminQuery.data),
			toastMessage,
			toastOpen,
			loadGames: gamesDropdownQuery.isSuccess,
			dropDownGames: gamesDropdownQuery.data || [],
			activeGame,
			isGameResolved,
			closeToast,
			handle_signin,
			handle_signup,
			handle_valid_user,
			handle_signout,
			getDropGames,
			selectActiveGame,
		}),
		[
			activeGame,
			closeToast,
			currentAdminQuery.data,
			gamesDropdownQuery.data,
			gamesDropdownQuery.isSuccess,
			getDropGames,
			handle_signin,
			handle_signout,
			handle_signup,
			handle_valid_user,
			isGameResolved,
			isLogin,
			isRegistering,
			selectActiveGame,
			toastMessage,
			toastOpen,
		]
	);

	return (
		<AuthAdminContext.Provider value={value}>
			{props.children}
		</AuthAdminContext.Provider>
	);
};

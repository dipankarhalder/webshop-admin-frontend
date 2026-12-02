import { useEffect } from "react";
import { redirectToLogin } from "@/config/coreFunc";

export function useAuthGuard() {
	useEffect(() => {
		void redirectToLogin();
	}, []);
}

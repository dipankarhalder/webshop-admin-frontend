import { useCallback, useState } from "react";
import type { UsePasswordVisibilityResult } from "@/types";

export function usePasswordVisibility(initialVisible = false): UsePasswordVisibilityResult {
	const [visible, setVisible] = useState(initialVisible);

	const toggle = useCallback(() => {
		setVisible((prev) => !prev);
	}, []);

	return {
		visible,
		inputType: visible ? "text" : "password",
		toggle,
	};
}

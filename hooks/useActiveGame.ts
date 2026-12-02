import { useCallback, useEffect, useState } from "react";
import { ensureGameId, getGameId } from "@/config/coreFunc";
import type { UseActiveGameResult } from "@/types";

export function useActiveGame(): UseActiveGameResult {
	const [gameId, setGameId] = useState<string | null>(null);
	const [gameLabel, setGameLabel] = useState("");
	const [isResolving, setIsResolving] = useState(true);

	const refreshGameId = useCallback(async () => {
		setIsResolving(true);
		const resolved = await ensureGameId();
		const stored = getGameId();
		setGameId(resolved);
		setGameLabel(stored?.label || resolved || "");
		setIsResolving(false);
		return resolved;
	}, []);

	useEffect(() => {
		refreshGameId();
	}, [refreshGameId]);

	return {
		gameId,
		gameLabel,
		isResolving,
		refreshGameId,
	};
}

import { useCallback, useContext, useEffect } from "react";
import { ensureGameId } from "@/config/coreFunc";
import { AuthAdminContext } from "@/admin/authAdminContext";
import type { UseActiveGameResult } from "@/types";

export function useActiveGame(): UseActiveGameResult {
	const { activeGame, isGameResolved, selectActiveGame } = useContext(AuthAdminContext);

	const refreshGameId = useCallback(async () => {
		const resolved = await ensureGameId();
		if (resolved && (!activeGame || activeGame.value !== resolved)) {
			selectActiveGame({
				value: resolved,
				label: resolved,
			});
		}
		return resolved;
	}, [activeGame, selectActiveGame]);

	useEffect(() => {
		if (isGameResolved && !activeGame) {
			void refreshGameId();
		}
	}, [activeGame, isGameResolved, refreshGameId]);

	return {
		gameId: activeGame?.value ?? null,
		gameLabel: activeGame?.label ?? "",
		isResolving: !isGameResolved,
		refreshGameId,
	};
}

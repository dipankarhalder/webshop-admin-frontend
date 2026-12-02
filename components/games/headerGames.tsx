import { useContext } from "react";
import { GameAdminContext } from "@/admin/gameAdminContext";

export default function HeaderGames() {
	const { listGames } = useContext(GameAdminContext);

	return (
		<div className="pageHeading">
			<div className="appPageHeadingLeft">
				<h2>
					Manage List of Games <b>{(listGames || []).length} items</b>
				</h2>
				<div className="appBradecum">... / Games / Manage Games</div>
			</div>
		</div>
	);
}

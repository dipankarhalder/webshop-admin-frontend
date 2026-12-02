import { useContext } from "react";
import csvDownload from "json-to-csv-export";
import { GameAdminContext } from "@/admin/gameAdminContext";
import { HiOutlineInboxIn } from "react-icons/hi";

export default function HeaderGames() {
	const { listGames } = useContext(GameAdminContext);

	return (
		<div className="pageHeading">
			<div className="appPageHeadingLeft">
				<h2>
					Manage List of Games <b>{listGames.length} items</b>
				</h2>
				<div className="appBradecum">... / Games / Manage Games</div>
			</div>
		</div>
	);
}

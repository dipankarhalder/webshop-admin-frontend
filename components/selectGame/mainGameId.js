import { useState, useContext } from "react";
import { useRouter } from "next/router";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import Dropdown from "react-dropdown";
import AdminPopup from "@/shared/adminPopup";
import { AuthAdminContext } from "@/admin/authAdminContext";
import { add_game_item } from "@/actions/game";

export default function MainGameId({ setShowGameItem, closeGamePopup }) {
	const router = useRouter();
	const { loadGames, dropDownGames, getDropGames } = useContext(AuthAdminContext);
	const [selValue, setSelValue] = useState(null);
	const [showCreateForm, setShowCreateForm] = useState(false);

	const [gameId, setGameId] = useState("");
	const [gameName, setGameName] = useState("");
	const [gameDesc, setGameDesc] = useState("");
	const [isCreating, setIsCreating] = useState(false);
	const [formError, setFormError] = useState("");

	const hasGames = Array.isArray(dropDownGames) && dropDownGames.length > 0;
	const isCreateMode = loadGames && (!hasGames || showCreateForm);

	const onHandleGameSelect = (item) => setSelValue(item);

	const saveGameIdInLocalStorage = () => {
		if (!selValue) return;
		setShowGameItem(selValue);
		localStorage.setItem("gameId", JSON.stringify(selValue));
		closeGamePopup();
		router.reload(window.location.pathname);
	};

	const handleCreateGame = async (e) => {
		e.preventDefault();
		setFormError("");

		if (!gameId.trim() || !gameName.trim()) {
			setFormError("Please provide both Game ID and Game Name.");
			return;
		}

		setIsCreating(true);
		const res = await add_game_item({
			game_xsolla_id: gameId.trim(),
			game_xsolla_name: gameName.trim(),
			game_xsolla_desc: gameDesc.trim(),
		});
		setIsCreating(false);

		if (res?.status === 201 || res?.status === 200) {
			const createdOption = {
				value: gameId.trim(),
				label: gameName.trim(),
			};
			setShowGameItem(createdOption);
			localStorage.setItem("gameId", JSON.stringify(createdOption));
			getDropGames();
			closeGamePopup();
			router.reload(window.location.pathname);
		} else {
			setFormError(res?.data?.message || "Failed to create game. Please try again.");
		}
	};

	return (
		<AdminPopup
			width={"440px"}
			headingPop={isCreateMode ? "Create New Game" : "Select Game Popup"}
			closePopup={closeGamePopup}
			disableClose={false}
			headingAlign="center"
		>
			{!loadGames ? (
				<div style={{ padding: "16px 0", textAlign: "center" }}>Loading games...</div>
			) : isCreateMode ? (
				<form onSubmit={handleCreateGame}>
					<div className="appGameSelectDropdown" style={{ flexDirection: "column", gap: "12px" }}>
						{!hasGames && (
							<p style={{ fontSize: "13px", color: "#666", margin: 0, textAlign: "center" }}>
								No games found. Create your first game to continue.
							</p>
						)}
						<div className="appFormItem" style={{ width: "100%" }}>
							<label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 500 }}>
								Game ID *
							</label>
							<input
								type="text"
								placeholder="e.g. 1001"
								value={gameId}
								onChange={(e) => setGameId(e.target.value)}
								style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #d0d5dd" }}
							/>
						</div>
						<div className="appFormItem" style={{ width: "100%" }}>
							<label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 500 }}>
								Game Name *
							</label>
							<input
								type="text"
								placeholder="e.g. Cyber Quest"
								value={gameName}
								onChange={(e) => setGameName(e.target.value)}
								style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #d0d5dd" }}
							/>
						</div>
						<div className="appFormItem" style={{ width: "100%" }}>
							<label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 500 }}>
								Description
							</label>
							<input
								type="text"
								placeholder="Optional game description"
								value={gameDesc}
								onChange={(e) => setGameDesc(e.target.value)}
								style={{ width: "100%", padding: "10px 12px", borderRadius: "6px", border: "1px solid #d0d5dd" }}
							/>
						</div>
						{formError && (
							<p style={{ color: "#d92d20", fontSize: "13px", margin: 0 }}>{formError}</p>
						)}
					</div>
					<div className="selectGameBtn" style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
						<button
							type="submit"
							disabled={isCreating}
							style={{
								border: "none",
								cursor: isCreating ? "not-allowed" : "pointer",
								padding: "10px 20px",
								borderRadius: "6px",
								background: "#111827",
								color: "#fff",
								fontWeight: 500,
							}}
						>
							{isCreating ? "Creating..." : "Create Game"}
						</button>
						{hasGames && (
							<span
								onClick={() => setShowCreateForm(false)}
								style={{ cursor: "pointer" }}
							>
								Back to Select
							</span>
						)}
					</div>
				</form>
			) : (
				<>
					<div className="appGameSelectDropdown">
						<div className="appGameDrop">
							<Dropdown
								options={dropDownGames}
								onChange={onHandleGameSelect}
								placeholder="Select an option"
								arrowClosed={<HiChevronDown />}
								arrowOpen={<HiChevronUp />}
							/>
						</div>
					</div>
					<div className="selectGameBtn" style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
						<span onClick={() => saveGameIdInLocalStorage()}>Save Game</span>
						<span onClick={() => setShowCreateForm(true)}>+ Create New Game</span>
					</div>
				</>
			)}
		</AdminPopup>
	);
}

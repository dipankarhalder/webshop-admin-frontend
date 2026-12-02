import moment from "moment";
import Link from "next/link";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import { useEffect, useRef, useState } from "react";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_game_items, add_game_item } from "@/actions/game";
import { edit_game_item, soft_delete_game_item, delete_game_item } from "@/actions/crud";
import { HiOutlinePhotograph, HiPlus } from "react-icons/hi";
import { UPDATEIMG } from "@/config/coreRoute";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
} from "@/shared/CrudActionModals";

const GAME_CREATE_FIELDS = [
	{ name: "game_xsolla_id", label: "Game ID", required: true, placeholder: "e.g. 1001" },
	{ name: "game_xsolla_name", label: "Game Name", required: true, placeholder: "e.g. Cyber Quest" },
	{ name: "game_xsolla_desc", label: "Description", placeholder: "Optional description" },
	{
		name: "game_xsolla_status",
		label: "Status",
		type: "select",
		defaultValue: "Y",
		options: [
			{ value: "Y", label: "Active (Y)" },
			{ value: "N", label: "Inactive (N)" },
		],
	},
];

const GAME_EDIT_FIELDS = [
	{ name: "game_xsolla_name", label: "Game Name", required: true },
	{ name: "game_xsolla_desc", label: "Description" },
	{
		name: "game_xsolla_status",
		label: "Status",
		type: "select",
		options: [
			{ value: "Y", label: "Active (Y)" },
			{ value: "N", label: "Inactive (N)" },
			{ value: "D", label: "Soft Deleted (D)" },
		],
	},
];

export default function ManageGames() {
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [games, setGames] = useState([]);
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadGames = async () => {
		const res = await get_all_game_items();
		if (res?.status === 200) {
			setGames(res.data?.data || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadGames();
	}, []);

	const handleCreate = async (values) => {
		const res = await add_game_item(values);
		if (res?.status !== 201 && res?.status !== 200) {
			throw new Error(res?.data?.message || "Failed to create game.");
		}
		setCreateOpen(false);
		loadGames();
	};

	const handleSaveEdit = async (values, record) => {
		await edit_game_item({
			game_xsolla_id: record.game_xsolla_id,
			...values,
		});
		setEditRecord(null);
		loadGames();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.game_xsolla_name}"?`)) return;
		await soft_delete_game_item(record.game_xsolla_id);
		loadGames();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.game_xsolla_name}"?`)) return;
		await delete_game_item(record.game_xsolla_id);
		loadGames();
	};

	return (
		<AdminLayout layoutProps={{ title: "Manage Games", description: "Manage Games" }}>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Manage List of Games <b>{isLoaded && `${games.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Games / Manage Games</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Game
					</button>
				</div>
				<div className="pageBody">
					{isLoaded ? (
						<div className="appManageDataTable gameListCover">
							<div className="gameHeader">
								<div className="gamename">Name</div>
								<div className="gameid">Game ID</div>
								<div className="gamecreatedate">Create Date</div>
								<div className="gameupdatedate">Update Date</div>
								<div className="gamestatus">Status & Actions</div>
							</div>
							<div className="gameBody">
								{games.length > 0 ? (
									games.map((item, idx) => (
										<div className="gameRowItem" key={item._id || idx}>
											<div className="gamename">
												<b>
													<span></span>
													<p>{item.game_xsolla_name}</p>
												</b>
											</div>
											<div className="gameid">{item.game_xsolla_id}</div>
											<div className="gamecreatedate">
												{item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "-"}
											</div>
											<div className="gameupdatedate">
												{item.updatedAt ? moment(item.updatedAt).format("YYYY-MM-DD") : "-"}
											</div>
											<div className={item.game_xsolla_status === "Y" ? "active" : "gamestatus"}>
												<p>
													{item.game_xsolla_status === "Y"
														? "Active"
														: item.game_xsolla_status === "D"
														? "Deleted"
														: "Inactive"}
												</p>
												<RowActionButtons
													onView={() => setViewRecord(item)}
													onEdit={() => setEditRecord(item)}
													onSoftDelete={() => handleSoftDelete(item)}
													onDelete={() => handleDelete(item)}
												/>
												<Link href={`${UPDATEIMG}/${item.game_xsolla_id}`} title="Update Images" style={{ marginLeft: "4px" }}>
													<HiOutlinePhotograph />
												</Link>
											</div>
										</div>
									))
								) : (
									<div className="gameRowItem">
										<div className="gamename">No games found</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create New Game"
				open={createOpen}
				fields={GAME_CREATE_FIELDS}
				onCreate={handleCreate}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Game Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Game"
				record={editRecord}
				fields={GAME_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

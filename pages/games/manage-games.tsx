import moment from "moment";
import Link from "next/link";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Photograph } from "@/ui/wsIcons";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { WsIcon, StatusBadge } from "@/ui";
import { useCrudModule } from "@/hooks/useCrudModule";
import { get_all_game_items, add_game_item } from "@/actions/game";
import { edit_game_item, soft_delete_game_item, delete_game_item } from "@/actions/crud";
import { UPDATEIMG } from "@/config/coreRoute";
import type { CrudField, GameRecord } from "@/types";

const GAME_CREATE_FIELDS: CrudField[] = [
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

const GAME_EDIT_FIELDS: CrudField[] = [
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
	const crud = useCrudModule<GameRecord>({
		queryKey: ["games"],
		fetchItems: async () => {
			const res = await get_all_game_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load games");
			return res.data?.data || [];
		},
		createItem: (values) => add_game_item(values),
		editItem: (values, record) =>
			edit_game_item({ game_xsolla_id: record.game_xsolla_id, ...values }),
		softDeleteItem: (record) => soft_delete_game_item(record.game_xsolla_id),
		deleteItem: (record) => delete_game_item(record.game_xsolla_id),
	});

	const columns = useMemo<ColumnDef<GameRecord>[]>(
		() => [
			{
				accessorKey: "game_xsolla_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.game_xsolla_name}</b>,
			},
			{ accessorKey: "game_xsolla_id", header: "Game ID" },
			{
				accessorKey: "createdAt",
				header: "Create Date",
				cell: ({ row }) =>
					row.original.createdAt ? moment(row.original.createdAt).format("YYYY-MM-DD") : "-",
			},
			{
				accessorKey: "updatedAt",
				header: "Update Date",
				cell: ({ row }) =>
					row.original.updatedAt ? moment(row.original.updatedAt).format("YYYY-MM-DD") : "-",
			},
			{
				id: "status",
				accessorKey: "game_xsolla_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					const statusLabel =
						item.game_xsolla_status === "Y"
							? "Active"
							: item.game_xsolla_status === "D"
							? "Deleted"
							: "Inactive";
					return (
						<StatusBadge label={statusLabel} active={item.game_xsolla_status === "Y"}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() => crud.requestSoftDelete(item, item.game_xsolla_name, "Soft Delete Game")}
								onDelete={() => crud.requestDelete(item, item.game_xsolla_name, "Delete Game Permanently")}
							/>
							<Link href={`${UPDATEIMG}/${item.game_xsolla_id}`} title="Update Images" style={{ marginLeft: "4px" }}>
								<WsIcon icon={Photograph} />
							</Link>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<GameRecord>
			layoutTitle="Manage Games"
			headingTitle="Manage List of Games"
			breadcrumb="... / Games / Manage Games"
			createButtonLabel="Create Game"
			createModalTitle="Create New Game"
			viewModalTitle="Game Details"
			editModalTitle="Edit Game"
			searchPlaceholder="Search games by name or ID..."
			emptyMessage="No games found"
			createFields={GAME_CREATE_FIELDS}
			editFields={GAME_EDIT_FIELDS}
			columns={columns}
			crud={crud}
		/>
	);
}

import Link from "next/link";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Photograph } from "@/ui/wsIcons";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { WsIcon, StatusBadge } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useCrudModule } from "@/hooks/useCrudModule";
import { get_all_game_items, add_game_item } from "@/actions/game";
import { edit_game_item, soft_delete_game_item, delete_game_item } from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { UPDATEIMG } from "@/config/coreRoute";
import { formatDate } from "../../utils/formatDate";
import type { CrudField, GameRecord, NextPageWithLayout } from "@/types";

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

const ManageGames: NextPageWithLayout = () => {
	const queryKey = useMemo(() => ["games"], []);
	const invalidateKeys = useMemo(() => [["games", "dropdown"]], []);

	const crud = useCrudModule<GameRecord>({
		queryKey,
		invalidateKeys,
		fetchPage: async ({ page, limit }) => {
			const res = await get_all_game_items({ page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load games");
			const items: GameRecord[] = res.data?.data || [];
			return {
				items,
				pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
			};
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
				cell: ({ row }) => formatDate(row.original.createdAt),
			},
			{
				accessorKey: "updatedAt",
				header: "Update Date",
				cell: ({ row }) => formatDate(row.original.updatedAt),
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
};

ManageGames.getLayout = getAdminLayout({
	title: "Manage Games",
	description: "Manage Games",
});

export default ManageGames;

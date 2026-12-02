import moment from "moment";
import Link from "next/link";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
	ConfirmActionModal,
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
	const queryClient = useQueryClient();
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: games = [], isLoading } = useQuery({
		queryKey: ["games"],
		queryFn: async () => {
			const res = await get_all_game_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load games");
			return res.data?.data || [];
		},
	});

	const createMutation = useMutation({
		mutationFn: async (values: Record<string, any>) => {
			const res = await add_game_item(values);
			if (res?.status !== 201 && res?.status !== 200) {
				throw new Error(res?.data?.message || "Failed to create game.");
			}
			return res;
		},
		onSuccess: () => {
			setCreateOpen(false);
			queryClient.invalidateQueries({ queryKey: ["games"] });
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			edit_game_item({
				game_xsolla_id: record.game_xsolla_id,
				...values,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["games"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_game_item(record.game_xsolla_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["games"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_game_item(record.game_xsolla_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["games"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "game_xsolla_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.game_xsolla_name}</b>,
			},
			{
				accessorKey: "game_xsolla_id",
				header: "Game ID",
			},
			{
				accessorKey: "createdAt",
				header: "Create Date",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
			},
			{
				accessorKey: "updatedAt",
				header: "Update Date",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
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
						<div className={item.game_xsolla_status === "Y" ? "tableStatus active" : "tableStatus"}>
							<p>{statusLabel}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Game",
										message: `Are you sure you want to soft delete "${item.game_xsolla_name}"?`,
										confirmLabel: "Soft Delete",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Game Permanently",
										message: `Permanently delete "${item.game_xsolla_name}"? This action cannot be undone.`,
										confirmLabel: "Delete",
										danger: true,
										onConfirm: () => deleteMutation.mutateAsync(item),
									})
								}
							/>
							<Link href={`${UPDATEIMG}/${item.game_xsolla_id}`} title="Update Images" style={{ marginLeft: "4px" }}>
								<HiOutlinePhotograph />
							</Link>
						</div>
					);
				},
			},
		],
		[softDeleteMutation, deleteMutation]
	);

	return (
		<AdminLayout layoutProps={{ title: "Manage Games", description: "Manage Games" }}>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Manage List of Games <b>{!isLoading && `${games.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Games / Manage Games</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Game
					</button>
				</div>
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={games}
							columns={columns}
							searchPlaceholder="Search games by name or ID..."
							emptyMessage="No games found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create New Game"
				open={createOpen}
				fields={GAME_CREATE_FIELDS}
				onCreate={(values) => createMutation.mutateAsync(values)}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Game Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Game"
				record={editRecord}
				fields={GAME_EDIT_FIELDS}
				onSave={(values, record) => editMutation.mutateAsync({ values, record })}
				onClose={() => setEditRecord(null)}
			/>
			<ConfirmActionModal
				open={Boolean(confirmAction)}
				title={confirmAction?.title}
				message={confirmAction?.message}
				confirmLabel={confirmAction?.confirmLabel}
				danger={confirmAction?.danger}
				onConfirm={confirmAction?.onConfirm}
				onClose={() => setConfirmAction(null)}
			/>
		</AdminLayout>
	);
}

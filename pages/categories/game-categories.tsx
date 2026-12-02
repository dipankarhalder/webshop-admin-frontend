import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { HiPlus } from "react-icons/hi";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import { redirectToLogin, ensureGameId } from "@/config/coreFunc";
import { get_all_attribute_items, add_attribute_item } from "@/actions/attribute";
import {
	edit_attribute_item,
	soft_delete_attribute_item,
	delete_attribute_item,
} from "@/actions/crud";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const ATTR_CREATE_FIELDS = [
	{ name: "external_id", label: "External ID", required: true, placeholder: "e.g. weapon_type" },
	{ name: "attribute_name", label: "Category Name", required: true, placeholder: "e.g. Weapon Type" },
];

const ATTR_EDIT_FIELDS = [
	{ name: "attribute_name", label: "Category Name", required: true },
	{
		name: "attribute_status",
		label: "Status",
		type: "select",
		options: [
			{ value: "Y", label: "Active (Y)" },
			{ value: "N", label: "Inactive (N)" },
			{ value: "D", label: "Soft Deleted (D)" },
		],
	},
];

export default function GameCategories() {
	const queryClient = useQueryClient();
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: categories = [], isLoading } = useQuery({
		queryKey: ["attributes", "game"],
		queryFn: async () => {
			const res = await get_all_attribute_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load categories");
			return res.data?.data || [];
		},
	});

	const createMutation = useMutation({
		mutationFn: async (values: Record<string, any>) => {
			const gameId = await ensureGameId();
			if (!gameId) {
				throw new Error("No game found. Please create or select a game first.");
			}
			const res = await add_attribute_item({
				game_xsolla_id: gameId,
				...values,
			});
			if (res?.status !== 201 && res?.status !== 200) {
				throw new Error(res?.data?.message || "Failed to create category.");
			}
			return res;
		},
		onSuccess: () => {
			setCreateOpen(false);
			queryClient.invalidateQueries({ queryKey: ["attributes"] });
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			edit_attribute_item({
				external_id: record.external_id,
				...values,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["attributes"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_attribute_item(record.external_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["attributes"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_attribute_item(record.external_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["attributes"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "attribute_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.attribute_name}</b>,
			},
			{
				accessorKey: "external_id",
				header: "External ID",
			},
			{
				id: "valuesCount",
				header: "Values",
				accessorFn: (row) => (row.values || []).length,
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
			},
			{
				id: "status",
				accessorKey: "attribute_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					const statusLabel =
						item.attribute_status === "Y"
							? "Active"
							: item.attribute_status === "D"
							? "Deleted"
							: "Inactive";
					return (
						<div className={item.attribute_status === "Y" ? "tableStatus active" : "tableStatus"}>
							<p>{statusLabel}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Category",
										message: `Are you sure you want to soft delete "${item.attribute_name}"?`,
										confirmLabel: "Soft Delete",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Category Permanently",
										message: `Permanently delete "${item.attribute_name}"? This action cannot be undone.`,
										confirmLabel: "Delete",
										danger: true,
										onConfirm: () => deleteMutation.mutateAsync(item),
									})
								}
							/>
						</div>
					);
				},
			},
		],
		[softDeleteMutation, deleteMutation]
	);

	return (
		<AdminLayout layoutProps={{ title: "Game Categories", description: "Game Categories" }}>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Game Categories <b>{!isLoading && `${categories.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Categories / Game Categories</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Category
					</button>
				</div>
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={categories}
							columns={columns}
							searchPlaceholder="Search game categories..."
							emptyMessage="No game categories found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create Game Category"
				open={createOpen}
				fields={ATTR_CREATE_FIELDS}
				onCreate={(values) => createMutation.mutateAsync(values)}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Category Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Category"
				record={editRecord}
				fields={ATTR_EDIT_FIELDS}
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

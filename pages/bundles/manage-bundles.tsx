import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_bundle_items, update_bundle_item } from "@/actions/bundle";
import { soft_delete_bundle_item, delete_bundle_item } from "@/actions/crud";
import HeaderBundle from "@/bundles/headerBundle";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const BUNDLE_EDIT_FIELDS = [
	{ name: "bundle_name", label: "Bundle Name" },
	{ name: "bundle_desc", label: "Description" },
	{
		name: "bundle_status",
		label: "Status",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive / Soft Deleted" },
		],
	},
	{
		name: "is_show_in_store",
		label: "Show in Store",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Yes" },
			{ value: false, label: "No" },
		],
	},
];

export default function ManageBundles() {
	const queryClient = useQueryClient();
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: bundles = [], isLoading } = useQuery({
		queryKey: ["bundles"],
		queryFn: async () => {
			const res = await get_all_bundle_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load bundles");
			return res.data?.data?.items || [];
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			update_bundle_item({
				game_xsolla_id: record.game_xsolla_id,
				bundle_sku: record.bundle_sku,
				bundle_name: values.bundle_name,
				bundle_desc: values.bundle_desc,
				is_enabled: values.bundle_status,
				is_show_in_store: values.is_show_in_store,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["bundles"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_bundle_item(record.bundle_sku),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["bundles"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_bundle_item(record.bundle_sku),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["bundles"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "bundle_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.bundle_name}</b>,
			},
			{
				accessorKey: "bundle_sku",
				header: "SKU",
			},
			{
				accessorKey: "is_show_in_store",
				header: "Store Visible",
				cell: ({ getValue }) => (getValue() ? "Yes" : "No"),
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
			},
			{
				id: "status",
				accessorKey: "bundle_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<div className={item.bundle_status ? "tableStatus active" : "tableStatus"}>
							<p>{item.bundle_status ? "Active" : "Inactive"}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Bundle",
										message: `Are you sure you want to soft delete "${item.bundle_name}"?`,
										confirmLabel: "Soft Delete",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Bundle Permanently",
										message: `Permanently delete "${item.bundle_name}"? This action cannot be undone.`,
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
		<AdminLayout layoutProps={{ title: "Manage Bundles", description: "Manage Bundles" }}>
			<div className="allPageCover">
				<HeaderBundle listBundles={bundles.length} csvlistdownload={bundles} />
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={bundles}
							columns={columns}
							searchPlaceholder="Search bundles by name or SKU..."
							emptyMessage="No bundles found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<ViewDetailsModal title="Bundle Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Bundle"
				record={editRecord}
				fields={BUNDLE_EDIT_FIELDS}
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

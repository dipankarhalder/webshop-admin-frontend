import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { HiPlus } from "react-icons/hi";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import { redirectToLogin, ensureGameId } from "@/config/coreFunc";
import { get_all_virtual_currencies, add_virtual_currency } from "@/actions/currency";
import {
	edit_virtual_currency,
	soft_delete_currency_item,
	delete_currency_item,
} from "@/actions/crud";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const PKG_CREATE_FIELDS = [
	{ name: "currency_sku", label: "Package SKU", required: true, placeholder: "e.g. pkg_gems_100" },
	{ name: "currency_name", label: "Package Name", required: true, placeholder: "e.g. 100 Gems Pack" },
	{ name: "description", label: "Description", placeholder: "Optional description" },
	{
		name: "is_enabled",
		label: "Status",
		type: "select",
		isBoolean: true,
		defaultValue: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive" },
		],
	},
	{
		name: "is_free",
		label: "Free Package",
		type: "select",
		isBoolean: true,
		defaultValue: false,
		options: [
			{ value: false, label: "No (Paid)" },
			{ value: true, label: "Yes (Free)" },
		],
	},
];

const PKG_EDIT_FIELDS = [
	{ name: "currency_name", label: "Package Name", required: true },
	{ name: "description", label: "Description" },
	{
		name: "is_enabled",
		label: "Status",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive / Soft Deleted" },
		],
	},
];

export default function CurrencyPackage() {
	const queryClient = useQueryClient();
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: packages = [], isLoading } = useQuery({
		queryKey: ["currency-packages"],
		queryFn: async () => {
			const res = await get_all_virtual_currencies();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load currency packages");
			return res.data?.data?.items || [];
		},
	});

	const createMutation = useMutation({
		mutationFn: async (values: Record<string, any>) => {
			const gameId = await ensureGameId();
			if (!gameId) {
				throw new Error("No game found. Please create or select a game first.");
			}
			const res = await add_virtual_currency({
				game_xsolla_id: gameId,
				...values,
			});
			if (res?.status !== 201 && res?.status !== 200) {
				throw new Error(res?.data?.message || "Failed to create currency package.");
			}
			return res;
		},
		onSuccess: () => {
			setCreateOpen(false);
			queryClient.invalidateQueries({ queryKey: ["currency-packages"] });
			queryClient.invalidateQueries({ queryKey: ["currencies"] });
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			edit_virtual_currency({
				currency_sku: record.currency_sku,
				...values,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["currency-packages"] });
			queryClient.invalidateQueries({ queryKey: ["currencies"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_currency_item(record.currency_sku),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["currency-packages"] });
			queryClient.invalidateQueries({ queryKey: ["currencies"] });
		},
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_currency_item(record.currency_sku),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["currency-packages"] });
			queryClient.invalidateQueries({ queryKey: ["currencies"] });
		},
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "currency_name",
				header: "Package Name",
				cell: ({ row }) => <b>{row.original.currency_name}</b>,
			},
			{
				accessorKey: "currency_sku",
				header: "SKU",
			},
			{
				accessorKey: "is_free",
				header: "Free",
				cell: ({ getValue }) => (getValue() ? "Yes" : "No"),
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
			},
			{
				id: "status",
				accessorKey: "is_enabled",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					return (
						<div className={item.is_enabled ? "tableStatus active" : "tableStatus"}>
							<p>{item.is_enabled ? "Active" : "Inactive"}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Currency Package",
										message: `Are you sure you want to soft delete "${item.currency_name}"?`,
										confirmLabel: "Soft Delete",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Currency Package Permanently",
										message: `Permanently delete "${item.currency_name}"? This action cannot be undone.`,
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
		<AdminLayout layoutProps={{ title: "Currency Package", description: "Currency Package" }}>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Currency Packages <b>{!isLoading && `${packages.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Currencies / Currency Package</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Package
					</button>
				</div>
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={packages}
							columns={columns}
							searchPlaceholder="Search currency packages..."
							emptyMessage="No currency packages found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create Currency Package"
				open={createOpen}
				fields={PKG_CREATE_FIELDS}
				onCreate={(values) => createMutation.mutateAsync(values)}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Package Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Currency Package"
				record={editRecord}
				fields={PKG_EDIT_FIELDS}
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

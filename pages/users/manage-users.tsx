import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_users_list, add_user_item, update_user_item } from "@/actions/user";
import { soft_delete_user_item, delete_user_item } from "@/actions/crud";
import { HiPlus } from "react-icons/hi";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const USER_CREATE_FIELDS = [
	{ name: "email", label: "Email", type: "email", required: true, placeholder: "player@webshop.com" },
	{ name: "username", label: "Username", required: true, placeholder: "player1" },
	{
		name: "is_tagged",
		label: "Tagged",
		type: "select",
		isBoolean: true,
		defaultValue: true,
		options: [
			{ value: true, label: "Yes" },
			{ value: false, label: "No" },
		],
	},
];

const USER_EDIT_FIELDS = [
	{ name: "username", label: "Username", required: true },
	{
		name: "status",
		label: "Status",
		type: "select",
		options: [
			{ value: "active", label: "Active" },
			{ value: "blocked", label: "Blocked / Soft Deleted" },
		],
	},
	{
		name: "is_tagged",
		label: "Tagged",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Yes" },
			{ value: false, label: "No" },
		],
	},
];

export default function ManageUsers() {
	const queryClient = useQueryClient();
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: users = [], isLoading } = useQuery({
		queryKey: ["users", { is_tagged: true }],
		queryFn: async () => {
			const res = await get_all_users_list({ is_tagged: true });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load users");
			return res.data?.data || [];
		},
	});

	const createMutation = useMutation({
		mutationFn: async (values: Record<string, any>) => {
			const res = await add_user_item(values);
			if (res?.status !== 201 && res?.status !== 200) {
				throw new Error(res?.data?.message || "Failed to create user.");
			}
			return res;
		},
		onSuccess: () => {
			setCreateOpen(false);
			queryClient.invalidateQueries({ queryKey: ["users"] });
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			update_user_item({
				email: record.email,
				...values,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["users"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_user_item(record.email),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_user_item(record.email),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "username",
				header: "Username",
				cell: ({ row }) => <b>{row.original.username}</b>,
			},
			{
				accessorKey: "email",
				header: "Email",
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
			},
			{
				accessorKey: "is_tagged",
				header: "Tagged",
				cell: ({ getValue }) => (getValue() ? "Yes" : "No"),
			},
			{
				id: "status",
				accessorKey: "status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					const statusVal = item.status || "active";
					return (
						<div className={statusVal === "active" ? "tableStatus active" : "tableStatus"}>
							<p>{statusVal}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete (Block) User",
										message: `Are you sure you want to soft delete (block) user "${item.email}"?`,
										confirmLabel: "Block User",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete User Permanently",
										message: `Permanently delete user "${item.email}"? This action cannot be undone.`,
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
		<AdminLayout
			layoutProps={{
				title: "Manage Users",
				description: "Manage Users",
			}}
		>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Manage List of Users{" "}
							<b>{!isLoading && `${users.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Users / Manage Users</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create User
					</button>
				</div>
				<div className="pageBody">
					{!isLoading ? (
						<TanStackDataTable
							data={users}
							columns={columns}
							searchPlaceholder="Search users by username or email..."
							emptyMessage="No users found"
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create User"
				open={createOpen}
				fields={USER_CREATE_FIELDS}
				onCreate={(values) => createMutation.mutateAsync(values)}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="User Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit User"
				record={editRecord}
				fields={USER_EDIT_FIELDS}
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

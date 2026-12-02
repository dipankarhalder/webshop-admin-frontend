import moment from "moment";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { useCrudModule } from "@/hooks/useCrudModule";
import { get_all_users_list, add_user_item, update_user_item } from "@/actions/user";
import { soft_delete_user_item, delete_user_item } from "@/actions/crud";
import type { CrudField, UserRecord } from "@/types";

const USER_CREATE_FIELDS: CrudField[] = [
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

const USER_EDIT_FIELDS: CrudField[] = [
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
	const crud = useCrudModule<UserRecord>({
		queryKey: ["users", "tagged"],
		invalidateKeys: [["users"]],
		fetchItems: async () => {
			const res = await get_all_users_list({ is_tagged: true });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load users");
			return res.data?.data || [];
		},
		createItem: (values) => add_user_item(values),
		editItem: (values, record) => update_user_item({ email: record.email, ...values }),
		softDeleteItem: (record) => soft_delete_user_item(record.email),
		deleteItem: (record) => delete_user_item(record.email),
	});

	const columns = useMemo<ColumnDef<UserRecord>[]>(
		() => [
			{
				accessorKey: "username",
				header: "Username",
				cell: ({ row }) => <b>{row.original.username}</b>,
			},
			{ accessorKey: "email", header: "Email" },
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ row }) =>
					row.original.createdAt ? moment(row.original.createdAt).format("YYYY-MM-DD") : "-",
			},
			{
				accessorKey: "is_tagged",
				header: "Tagged",
				cell: ({ row }) => (row.original.is_tagged ? "Yes" : "No"),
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
						<StatusBadge label={statusVal} active={statusVal === "active"}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() =>
									crud.requestSoftDelete(item, item.email, "Soft Delete (Block) User", "Block User")
								}
								onDelete={() => crud.requestDelete(item, item.email, "Delete User Permanently")}
							/>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<UserRecord>
			layoutTitle="Manage Users"
			headingTitle="Manage List of Users"
			breadcrumb="... / Users / Manage Users"
			createButtonLabel="Create User"
			createModalTitle="Create User"
			viewModalTitle="User Details"
			editModalTitle="Edit User"
			searchPlaceholder="Search users by username or email..."
			emptyMessage="No users found"
			createFields={USER_CREATE_FIELDS}
			editFields={USER_EDIT_FIELDS}
			columns={columns}
			crud={crud}
		/>
	);
}

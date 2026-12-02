import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Plus } from "@/ui/wsIcons";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import PlayerAuthModal from "@/users/PlayerAuthModal";
import { Button, PageHeading, StatusBadge, WsIcon } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useCrudModule } from "@/hooks/useCrudModule";
import {
	add_user_item,
	get_all_users_list,
	get_user_details,
	update_user_item,
} from "@/actions/user";
import { soft_delete_user_item, delete_user_item } from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { CrudField, NextPageWithLayout, UserRecord } from "@/types";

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

const ManageUsers: NextPageWithLayout = () => {
	const [playerAuthOpen, setPlayerAuthOpen] = useState(false);
	const queryKey = useMemo(() => ["users", "tagged"], []);
	const invalidateKeys = useMemo(() => [["users"]], []);

	const crud = useCrudModule<UserRecord>({
		queryKey,
		invalidateKeys,
		fetchPage: async ({ page, limit }) => {
			const res = await get_all_users_list({ is_tagged: true, page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load users");
			const items: UserRecord[] = res.data?.data || [];
			return {
				items,
				pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
			};
		},
		fetchDetails: async (record) => {
			const res = await get_user_details({ email: record.email });
			return res?.status === 200 ? res.data?.data || null : null;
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
				cell: ({ row }) => formatDate(row.original.createdAt),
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
			customHeader={
				<PageHeading
					title="Manage List of Users"
					count={crud.totalCount}
					showCount={!crud.isLoading}
					breadcrumb="... / Users / Manage Users"
					actions={
						<>
							<Button variant="secondary" onClick={() => setPlayerAuthOpen(true)}>
								Player Auth
							</Button>
							<Button variant="create" onClick={() => crud.setCreateOpen(true)}>
								<WsIcon icon={Plus} /> Create User
							</Button>
						</>
					}
				/>
			}
			extraContent={
				<PlayerAuthModal
					open={playerAuthOpen}
					onClose={() => setPlayerAuthOpen(false)}
				/>
			}
		/>
	);
};

ManageUsers.getLayout = getAdminLayout({
	title: "Manage Users",
	description: "Manage Users",
});

export default ManageUsers;

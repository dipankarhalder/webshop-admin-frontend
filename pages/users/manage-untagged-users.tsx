import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useCrudModule } from "@/hooks/useCrudModule";
import {
	get_all_users_list,
	get_user_details,
	update_user_item,
} from "@/actions/user";
import { soft_delete_user_item, delete_user_item } from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { CrudField, NextPageWithLayout, UserRecord } from "@/types";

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

const ManageUntaggedUsers: NextPageWithLayout = () => {
	const queryKey = useMemo(() => ["users", "untagged"], []);
	const invalidateKeys = useMemo(() => [["users"]], []);

	const crud = useCrudModule<UserRecord>({
		queryKey,
		invalidateKeys,
		fetchPage: async ({ page, limit }) => {
			const res = await get_all_users_list({ is_tagged: false, page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load untagged users");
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
			headingTitle="Manage Untagged Users"
			breadcrumb="... / Users / Untagged Users"
			viewModalTitle="User Details"
			editModalTitle="Edit User"
			searchPlaceholder="Search untagged users..."
			emptyMessage="No untagged users found"
			editFields={USER_EDIT_FIELDS}
			columns={columns}
			crud={crud}
		/>
	);
};

ManageUntaggedUsers.getLayout = getAdminLayout({
	title: "Manage Untagged Users",
	description: "Manage Untagged Users",
});

export default ManageUntaggedUsers;

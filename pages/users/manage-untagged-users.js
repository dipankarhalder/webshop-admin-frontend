import moment from "moment";
import { useEffect, useState, useRef } from "react";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_users_list, update_user_item } from "@/actions/user";
import { soft_delete_user_item, delete_user_item } from "@/actions/crud";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
} from "@/shared/CrudActionModals";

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

export default function ManageUntaggedUsers() {
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [users, setUsers] = useState([]);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadUntaggedUsers = async () => {
		const res = await get_all_users_list({ is_tagged: false });
		if (res?.status === 200) {
			setUsers(res.data?.data || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadUntaggedUsers();
	}, []);

	const handleSaveEdit = async (values, record) => {
		await update_user_item({
			email: record.email,
			...values,
		});
		setEditRecord(null);
		loadUntaggedUsers();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete (block) user "${record.email}"?`)) return;
		await soft_delete_user_item(record.email);
		loadUntaggedUsers();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete user "${record.email}"?`)) return;
		await delete_user_item(record.email);
		loadUntaggedUsers();
	};

	return (
		<AdminLayout
			layoutProps={{
				title: "Manage Untagged Users",
				description: "Manage Untagged Users",
			}}
		>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Manage Untagged Users <b>{isLoaded && `${users.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Users / Untagged Users</div>
					</div>
				</div>
				<div className="pageBody">
					{isLoaded ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div className="tableGameName">Username</div>
								<div className="tableGameId">Email</div>
								<div className="tableAddDate">Created</div>
								<div className="tableUpdateDate">Tagged</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{users.length > 0 ? (
									users.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<p>{item.username}</p>
												</b>
											</div>
											<div className="tableGameId">{item.email}</div>
											<div className="tableAddDate">
												{item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "-"}
											</div>
											<div className="tableUpdateDate">{item.is_tagged ? "Yes" : "No"}</div>
											<div className={item.status === "active" ? "tableStatus active" : "tableStatus"}>
												<p>{item.status || "active"}</p>
												<RowActionButtons
													onView={() => setViewRecord(item)}
													onEdit={() => setEditRecord(item)}
													onSoftDelete={() => handleSoftDelete(item)}
													onDelete={() => handleDelete(item)}
												/>
											</div>
										</div>
									))
								) : (
									<div className="appTableRowItem">
										<div className="tableGameName">No untagged users found</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<ViewDetailsModal title="User Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit User"
				record={editRecord}
				fields={USER_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

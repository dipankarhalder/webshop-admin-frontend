import moment from "moment";
import { useEffect, useContext, useRef, useState } from "react";
import { redirectToLogin } from "@/config/coreFunc";
import { GameAdminContext } from "@/admin/gameAdminContext";
import { add_user_item, update_user_item } from "@/actions/user";
import { soft_delete_user_item, delete_user_item } from "@/actions/crud";
import { HiChevronDown, HiChevronUp, HiPlus } from "react-icons/hi";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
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
	const fetchRef = useRef(false);
	const {
		isLoadUserList,
		listUserList,
		getAllUser,
		filtName,
		filtByName,
	} = useContext(GameAdminContext);

	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		getAllUser({ is_tagged: true });
	}, []);

	const handleCreate = async (values) => {
		const res = await add_user_item(values);
		if (res?.status !== 201 && res?.status !== 200) {
			throw new Error(res?.data?.message || "Failed to create user.");
		}
		setCreateOpen(false);
		getAllUser({ is_tagged: true });
	};

	const handleSaveEdit = async (values, record) => {
		await update_user_item({
			email: record.email,
			...values,
		});
		setEditRecord(null);
		getAllUser({ is_tagged: true });
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete (block) user "${record.email}"?`)) return;
		await soft_delete_user_item(record.email);
		getAllUser({ is_tagged: true });
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete user "${record.email}"?`)) return;
		await delete_user_item(record.email);
		getAllUser({ is_tagged: true });
	};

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
							<b>{isLoadUserList && `${listUserList.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Users / Manage Users</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create User
					</button>
				</div>
				<div className="pageBody">
					{isLoadUserList ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div
									className="tableGameName"
									onClick={() => filtByName("nameAsc")}
								>
									Username
									{filtName === "nameAsc" ? <HiChevronDown /> : <HiChevronUp />}
								</div>
								<div className="tableGameId">Email</div>
								<div className="tableAddDate">Created</div>
								<div className="tableUpdateDate">Tagged</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{listUserList.length > 0 ? (
									listUserList.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<span></span>
													<p>{item.username}</p>
												</b>
											</div>
											<div className="tableGameId">{item.email}</div>
											<div className="tableAddDate">
												{item.createdAt
													? moment(item.createdAt).format("YYYY-MM-DD")
													: "-"}
											</div>
											<div className="tableUpdateDate">
												{item.is_tagged ? "Yes" : "No"}
											</div>
											<div
												className={
													item.status === "active"
														? "tableStatus active"
														: "tableStatus"
												}
											>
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
										<div className="tableGameName">No users found</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<CreateRecordModal
				title="Create User"
				open={createOpen}
				fields={USER_CREATE_FIELDS}
				onCreate={handleCreate}
				onClose={() => setCreateOpen(false)}
			/>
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

import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { HiPlus } from "react-icons/hi";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import { redirectToLogin, getGameId } from "@/config/coreFunc";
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
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [categories, setCategories] = useState([]);
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadCategories = async () => {
		const res = await get_all_attribute_items();
		if (res?.status === 200) {
			setCategories(res.data?.data || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadCategories();
	}, []);

	const handleCreate = async (values) => {
		const game = getGameId();
		const res = await add_attribute_item({
			game_xsolla_id: game?.value || "1001",
			...values,
		});
		if (res?.status !== 201 && res?.status !== 200) {
			throw new Error(res?.data?.message || "Failed to create category.");
		}
		setCreateOpen(false);
		loadCategories();
	};

	const handleSaveEdit = async (values, record) => {
		await edit_attribute_item({
			external_id: record.external_id,
			...values,
		});
		setEditRecord(null);
		loadCategories();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.attribute_name}"?`)) return;
		await soft_delete_attribute_item(record.external_id);
		loadCategories();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.attribute_name}"?`)) return;
		await delete_attribute_item(record.external_id);
		loadCategories();
	};

	return (
		<AdminLayout layoutProps={{ title: "Game Categories", description: "Game Categories" }}>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Game Categories <b>{isLoaded && `${categories.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Categories / Game Categories</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Category
					</button>
				</div>
				<div className="pageBody">
					{isLoaded ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div className="tableGameName">Name</div>
								<div className="tableGameId">External ID</div>
								<div className="tableAddDate">Values</div>
								<div className="tableUpdateDate">Created</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{categories.length > 0 ? (
									categories.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<p>{item.attribute_name}</p>
												</b>
											</div>
											<div className="tableGameId">{item.external_id}</div>
											<div className="tableAddDate">{(item.values || []).length}</div>
											<div className="tableUpdateDate">
												{item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "-"}
											</div>
											<div className={item.attribute_status === "Y" ? "tableStatus active" : "tableStatus"}>
												<p>{item.attribute_status === "Y" ? "Active" : item.attribute_status === "D" ? "Deleted" : "Inactive"}</p>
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
										<div className="tableGameName">No game categories found</div>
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
				title="Create Game Category"
				open={createOpen}
				fields={ATTR_CREATE_FIELDS}
				onCreate={handleCreate}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Category Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Category"
				record={editRecord}
				fields={ATTR_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

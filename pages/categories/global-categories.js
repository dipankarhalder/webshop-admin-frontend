import moment from "moment";
import { useEffect, useContext, useRef, useState, Fragment } from "react";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import HeadingGcategory from "@/globalCategory/headingGcategory";
import ListMoreCategory from "@/globalCategory/listMoreCategory";
import AddGcategory from "@/globalCategory/addGcategory";
import AddGcatValue from "@/globalCategory/addGcatValue";
import { redirectToLogin } from "@/config/coreFunc";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import { Toast } from "@/shared/toast";
import { get_all_attribute_items } from "@/actions/attribute";
import {
	edit_attribute_item,
	soft_delete_attribute_item,
	delete_attribute_item,
} from "@/actions/crud";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
} from "@/shared/CrudActionModals";

const ATTR_EDIT_FIELDS = [
	{ name: "attribute_name", label: "Attribute / Category Name" },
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

export default function GlobalCategories() {
	const fetchRef = useRef(false);
	const {
		openGcatValue,
		openAddCategory,
		toastMessage,
		toastOpen,
		closeToast,
	} = useContext(GlobalCategoryContext);

	const [isLoaded, setIsLoaded] = useState(false);
	const [attributes, setAttributes] = useState([]);
	const [moreList, setMoreList] = useState(null);
	const [openMoreListPop, setOpenMoreListPop] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const closeMorePopup = () => setOpenMoreListPop(false);

	const loadAttributes = async () => {
		const res = await get_all_attribute_items();
		if (res?.status === 200) {
			setAttributes(res.data?.data || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadAttributes();
	}, []);

	const handleSaveEdit = async (values, record) => {
		await edit_attribute_item({
			external_id: record.external_id,
			...values,
		});
		setEditRecord(null);
		loadAttributes();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.attribute_name}"?`)) return;
		await soft_delete_attribute_item(record.external_id);
		loadAttributes();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.attribute_name}"?`)) return;
		await delete_attribute_item(record.external_id);
		loadAttributes();
	};

	return (
		<AdminLayout
			layoutProps={{
				title: "Global Categories",
				description: "Global Categories",
			}}
		>
			<div className="allPageCover">
				{isLoaded ? (
					<Fragment>
						<HeadingGcategory />
						<div className="pageBody">
							<div className="appManageDataTable gameListCover">
								<div className="appTableHeader">
									<div className="tableGameName">Name</div>
									<div className="tableGameId">External ID</div>
									<div className="tableAddDate">Values</div>
									<div className="tableUpdateDate">Created</div>
									<div className="tableStatus">Status & Actions</div>
								</div>
								<div className="appTableBody">
									{attributes.length > 0 ? (
										attributes.map((item, idx) => (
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
											<div className="tableGameName">No categories found</div>
										</div>
									)}
								</div>
							</div>
						</div>
					</Fragment>
				) : (
					<AdminLoading />
				)}
			</div>
			{openMoreListPop && (
				<ListMoreCategory moreList={moreList} closeMorePopup={closeMorePopup} />
			)}
			{openAddCategory && <AddGcategory />}
			{openGcatValue && <AddGcatValue />}
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="success" />
			)}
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

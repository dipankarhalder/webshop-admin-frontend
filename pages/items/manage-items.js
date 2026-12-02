import moment from "moment";
import { useEffect, useRef, useState } from "react";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import HeaderItems from "@/items/headerItems";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_items_data, update_virtual_item } from "@/actions/items";
import { soft_delete_virtual_item, delete_virtual_item } from "@/actions/crud";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
} from "@/shared/CrudActionModals";

const ITEM_EDIT_FIELDS = [
	{ name: "virtual_item_name", label: "Item Name" },
	{ name: "virtual_item_desc", label: "Description" },
	{
		name: "virtual_item_status",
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

export default function ManageItems() {
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [items, setItems] = useState([]);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadItems = async () => {
		const res = await get_all_items_data();
		if (res?.status === 200) {
			setItems(res.data?.data?.items || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadItems();
	}, []);

	const handleSaveEdit = async (values, record) => {
		await update_virtual_item({
			virtual_item_sku: record.virtual_item_sku,
			...values,
		});
		setEditRecord(null);
		loadItems();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.virtual_item_name}"?`)) return;
		await soft_delete_virtual_item(record.virtual_item_sku);
		loadItems();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.virtual_item_name}"?`)) return;
		await delete_virtual_item(record.virtual_item_sku);
		loadItems();
	};

	return (
		<AdminLayout layoutProps={{ title: "Manage Items", description: "Manage Items" }}>
			<div className="allPageCover">
				<HeaderItems listItems={items.length} csvlistdownload={items} />
				<div className="pageBody">
					{isLoaded ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div className="tableGameName">Name</div>
								<div className="tableGameId">SKU</div>
								<div className="tableAddDate">Store Visible</div>
								<div className="tableUpdateDate">Created</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{items.length > 0 ? (
									items.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<p>{item.virtual_item_name}</p>
												</b>
											</div>
											<div className="tableGameId">{item.virtual_item_sku}</div>
											<div className="tableAddDate">{item.is_show_in_store ? "Yes" : "No"}</div>
											<div className="tableUpdateDate">
												{item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "-"}
											</div>
											<div className={item.virtual_item_status ? "tableStatus active" : "tableStatus"}>
												<p>{item.virtual_item_status ? "Active" : "Inactive"}</p>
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
										<div className="tableGameName">No items found</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<ViewDetailsModal title="Item Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Virtual Item"
				record={editRecord}
				fields={ITEM_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

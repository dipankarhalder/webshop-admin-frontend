import moment from "moment";
import { useState, useRef, useEffect } from "react";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_bundle_items, update_bundle_item } from "@/actions/bundle";
import { soft_delete_bundle_item, delete_bundle_item } from "@/actions/crud";
import HeaderBundle from "@/bundles/headerBundle";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
} from "@/shared/CrudActionModals";

const BUNDLE_EDIT_FIELDS = [
	{ name: "bundle_name", label: "Bundle Name" },
	{ name: "bundle_desc", label: "Description" },
	{
		name: "bundle_status",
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

export default function ManageBundles() {
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [bundles, setBundles] = useState([]);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadBundles = async () => {
		const res = await get_all_bundle_items();
		if (res?.status === 200) {
			setBundles(res.data?.data?.items || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadBundles();
	}, []);

	const handleSaveEdit = async (values, record) => {
		await update_bundle_item({
			game_xsolla_id: record.game_xsolla_id,
			bundle_sku: record.bundle_sku,
			bundle_name: values.bundle_name,
			bundle_desc: values.bundle_desc,
			is_enabled: values.bundle_status,
			is_show_in_store: values.is_show_in_store,
		});
		setEditRecord(null);
		loadBundles();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.bundle_name}"?`)) return;
		await soft_delete_bundle_item(record.bundle_sku);
		loadBundles();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.bundle_name}"?`)) return;
		await delete_bundle_item(record.bundle_sku);
		loadBundles();
	};

	return (
		<AdminLayout layoutProps={{ title: "Manage Bundles", description: "Manage Bundles" }}>
			<div className="allPageCover">
				<HeaderBundle listBundles={bundles.length} csvlistdownload={bundles} />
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
								{bundles.length > 0 ? (
									bundles.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<p>{item.bundle_name}</p>
												</b>
											</div>
											<div className="tableGameId">{item.bundle_sku}</div>
											<div className="tableAddDate">{item.is_show_in_store ? "Yes" : "No"}</div>
											<div className="tableUpdateDate">
												{item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "-"}
											</div>
											<div className={item.bundle_status ? "tableStatus active" : "tableStatus"}>
												<p>{item.bundle_status ? "Active" : "Inactive"}</p>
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
										<div className="tableGameName">No bundles found</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<ViewDetailsModal title="Bundle Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Bundle"
				record={editRecord}
				fields={BUNDLE_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

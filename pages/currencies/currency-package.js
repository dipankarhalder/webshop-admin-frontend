import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { HiPlus } from "react-icons/hi";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import { redirectToLogin, getGameId } from "@/config/coreFunc";
import { get_all_virtual_currencies, add_virtual_currency } from "@/actions/currency";
import {
	edit_virtual_currency,
	soft_delete_currency_item,
	delete_currency_item,
} from "@/actions/crud";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	CreateRecordModal,
} from "@/shared/CrudActionModals";

const PKG_CREATE_FIELDS = [
	{ name: "currency_sku", label: "Package SKU", required: true, placeholder: "e.g. pkg_gems_100" },
	{ name: "currency_name", label: "Package Name", required: true, placeholder: "e.g. 100 Gems Pack" },
	{ name: "description", label: "Description", placeholder: "Optional description" },
	{
		name: "is_enabled",
		label: "Status",
		type: "select",
		isBoolean: true,
		defaultValue: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive" },
		],
	},
	{
		name: "is_free",
		label: "Free Package",
		type: "select",
		isBoolean: true,
		defaultValue: false,
		options: [
			{ value: false, label: "No (Paid)" },
			{ value: true, label: "Yes (Free)" },
		],
	},
];

const PKG_EDIT_FIELDS = [
	{ name: "currency_name", label: "Package Name", required: true },
	{ name: "description", label: "Description" },
	{
		name: "is_enabled",
		label: "Status",
		type: "select",
		isBoolean: true,
		options: [
			{ value: true, label: "Active" },
			{ value: false, label: "Inactive / Soft Deleted" },
		],
	},
];

export default function CurrencyPackage() {
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [packages, setPackages] = useState([]);
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadPackages = async () => {
		const res = await get_all_virtual_currencies();
		if (res?.status === 200) {
			setPackages(res.data?.data?.items || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadPackages();
	}, []);

	const handleCreate = async (values) => {
		const game = getGameId();
		const res = await add_virtual_currency({
			game_xsolla_id: game?.value || "1001",
			...values,
		});
		if (res?.status !== 201 && res?.status !== 200) {
			throw new Error(res?.data?.message || "Failed to create currency package.");
		}
		setCreateOpen(false);
		loadPackages();
	};

	const handleSaveEdit = async (values, record) => {
		await edit_virtual_currency({
			currency_sku: record.currency_sku,
			...values,
		});
		setEditRecord(null);
		loadPackages();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.currency_name}"?`)) return;
		await soft_delete_currency_item(record.currency_sku);
		loadPackages();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.currency_name}"?`)) return;
		await delete_currency_item(record.currency_sku);
		loadPackages();
	};

	return (
		<AdminLayout layoutProps={{ title: "Currency Package", description: "Currency Package" }}>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Currency Packages <b>{isLoaded && `${packages.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Currencies / Currency Package</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Package
					</button>
				</div>
				<div className="pageBody">
					{isLoaded ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div className="tableGameName">Package Name</div>
								<div className="tableGameId">SKU</div>
								<div className="tableAddDate">Free</div>
								<div className="tableUpdateDate">Created</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{packages.length > 0 ? (
									packages.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<p>{item.currency_name}</p>
												</b>
											</div>
											<div className="tableGameId">{item.currency_sku}</div>
											<div className="tableAddDate">{item.is_free ? "Yes" : "No"}</div>
											<div className="tableUpdateDate">
												{item.createdAt ? moment(item.createdAt).format("YYYY-MM-DD") : "-"}
											</div>
											<div className={item.is_enabled ? "tableStatus active" : "tableStatus"}>
												<p>{item.is_enabled ? "Active" : "Inactive"}</p>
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
										<div className="tableGameName">No currency packages found</div>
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
				title="Create Currency Package"
				open={createOpen}
				fields={PKG_CREATE_FIELDS}
				onCreate={handleCreate}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Package Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Currency Package"
				record={editRecord}
				fields={PKG_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

import moment from "moment";
import { useState, useEffect, useRef } from "react";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import { redirectToLogin } from "@/config/coreFunc";
import { get_all_virtual_currencies } from "@/actions/currency";
import {
	edit_virtual_currency,
	soft_delete_currency_item,
	delete_currency_item,
} from "@/actions/crud";
import HeaderVCurrency from "@/currency/headerVCurrency";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
} from "@/shared/CrudActionModals";

const CURRENCY_EDIT_FIELDS = [
	{ name: "currency_name", label: "Currency Name" },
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

export default function ManageCurrency() {
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [currencies, setCurrencies] = useState([]);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadCurrencies = async () => {
		const res = await get_all_virtual_currencies();
		if (res?.status === 200) {
			setCurrencies(res.data?.data?.items || []);
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadCurrencies();
	}, []);

	const handleSaveEdit = async (values, record) => {
		await edit_virtual_currency({
			currency_sku: record.currency_sku,
			...values,
		});
		setEditRecord(null);
		loadCurrencies();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.currency_name}"?`)) return;
		await soft_delete_currency_item(record.currency_sku);
		loadCurrencies();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.currency_name}"?`)) return;
		await delete_currency_item(record.currency_sku);
		loadCurrencies();
	};

	return (
		<AdminLayout layoutProps={{ title: "Manage Currency", description: "Manage Currency" }}>
			<div className="allPageCover">
				<HeaderVCurrency listCurrency={currencies.length} />
				<div className="pageBody">
					{isLoaded ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div className="tableGameName">Name</div>
								<div className="tableGameId">SKU</div>
								<div className="tableAddDate">Free</div>
								<div className="tableUpdateDate">Created</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{currencies.length > 0 ? (
									currencies.map((item, idx) => (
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
										<div className="tableGameName">No currencies found</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			<ViewDetailsModal title="Currency Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Virtual Currency"
				record={editRecord}
				fields={CURRENCY_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

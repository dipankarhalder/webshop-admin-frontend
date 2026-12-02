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

const DISCOUNT_CREATE_FIELDS = [
	{ name: "external_id", label: "Discount Code / ID", required: true, placeholder: "e.g. SUMMER25" },
	{ name: "attribute_name", label: "Discount Title", required: true, placeholder: "e.g. Summer 25% Off" },
];

const DISCOUNT_EDIT_FIELDS = [
	{ name: "attribute_name", label: "Discount Title", required: true },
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

export default function ManageDiscounts() {
	const fetchRef = useRef(false);
	const [isLoaded, setIsLoaded] = useState(false);
	const [discounts, setDiscounts] = useState([]);
	const [createOpen, setCreateOpen] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);

	const loadDiscounts = async () => {
		const res = await get_all_attribute_items();
		if (res?.status === 200) {
			const all = res.data?.data || [];
			setDiscounts(all.filter((a) => String(a.external_id || "").startsWith("discount_")));
		}
		setIsLoaded(true);
	};

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
		loadDiscounts();
	}, []);

	const handleCreate = async (values) => {
		const game = getGameId();
		const code = String(values.external_id).startsWith("discount_")
			? values.external_id
			: `discount_${values.external_id}`;
		const res = await add_attribute_item({
			game_xsolla_id: game?.value || "1001",
			external_id: code,
			attribute_name: values.attribute_name,
		});
		if (res?.status !== 201 && res?.status !== 200) {
			throw new Error(res?.data?.message || "Failed to create discount.");
		}
		setCreateOpen(false);
		loadDiscounts();
	};

	const handleSaveEdit = async (values, record) => {
		await edit_attribute_item({
			external_id: record.external_id,
			...values,
		});
		setEditRecord(null);
		loadDiscounts();
	};

	const handleSoftDelete = async (record) => {
		if (!window.confirm(`Soft delete "${record.attribute_name}"?`)) return;
		await soft_delete_attribute_item(record.external_id);
		loadDiscounts();
	};

	const handleDelete = async (record) => {
		if (!window.confirm(`Permanently delete "${record.attribute_name}"?`)) return;
		await delete_attribute_item(record.external_id);
		loadDiscounts();
	};

	return (
		<AdminLayout layoutProps={{ title: "Manage Discounts", description: "Manage Discounts" }}>
			<div className="allPageCover">
				<div className="pageHeading">
					<div className="appPageHeadingLeft">
						<h2>
							Manage Discounts <b>{isLoaded && `${discounts.length} items`}</b>
						</h2>
						<div className="appBradecum">... / Discounts / Manage Discounts</div>
					</div>
					<button type="button" className="crudCreateBtn" onClick={() => setCreateOpen(true)}>
						<HiPlus /> Create Discount
					</button>
				</div>
				<div className="pageBody">
					{isLoaded ? (
						<div className="appManageDataTable gameListCover">
							<div className="appTableHeader">
								<div className="tableGameName">Discount Title</div>
								<div className="tableGameId">Code</div>
								<div className="tableAddDate">Game ID</div>
								<div className="tableUpdateDate">Created</div>
								<div className="tableStatus">Status & Actions</div>
							</div>
							<div className="appTableBody">
								{discounts.length > 0 ? (
									discounts.map((item, idx) => (
										<div className="appTableRowItem" key={item._id || idx}>
											<div className="tableGameName">
												<b>
													<p>{item.attribute_name}</p>
												</b>
											</div>
											<div className="tableGameId">
												{String(item.external_id).replace(/^discount_/, "")}
											</div>
											<div className="tableAddDate">{item.game_xsolla_id}</div>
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
										<div className="tableGameName">No discounts found</div>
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
				title="Create Discount"
				open={createOpen}
				fields={DISCOUNT_CREATE_FIELDS}
				onCreate={handleCreate}
				onClose={() => setCreateOpen(false)}
			/>
			<ViewDetailsModal title="Discount Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Discount"
				record={editRecord}
				fields={DISCOUNT_EDIT_FIELDS}
				onSave={handleSaveEdit}
				onClose={() => setEditRecord(null)}
			/>
		</AdminLayout>
	);
}

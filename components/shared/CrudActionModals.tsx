import { useState, useEffect } from "react";
import { HiEye, HiPencil, HiBan, HiTrash } from "react-icons/hi";
import AdminPopup from "@/shared/adminPopup";

export function RowActionButtons({ onView, onEdit, onSoftDelete, onDelete }) {
	return (
		<div className="crudActionGroup">
			{onView && (
				<button
					type="button"
					title="View Details"
					onClick={onView}
					className="crudIconBtn crudView"
				>
					<HiEye />
				</button>
			)}
			{onEdit && (
				<button
					type="button"
					title="Edit"
					onClick={onEdit}
					className="crudIconBtn crudEdit"
				>
					<HiPencil />
				</button>
			)}
			{onSoftDelete && (
				<button
					type="button"
					title="Soft Delete"
					onClick={onSoftDelete}
					className="crudIconBtn crudSoftDelete"
				>
					<HiBan />
				</button>
			)}
			{onDelete && (
				<button
					type="button"
					title="Delete Permanently"
					onClick={onDelete}
					className="crudIconBtn crudDelete"
				>
					<HiTrash />
				</button>
			)}
		</div>
	);
}

export function ViewDetailsModal({ title, record, onClose }) {
	if (!record) return null;
	const entries = Object.entries(record).filter(([k]) => k !== "__v");

	return (
		<AdminPopup
			width={"540px"}
			headingPop={title || "Record Details"}
			closePopup={onClose}
			disableClose={false}
			headingAlign="left"
		>
			<div className="crudDetailsList">
				{entries.map(([key, value]) => (
					<div key={key} className="crudDetailsRow">
						<strong className="crudDetailsKey">{key}</strong>
						<span className="crudDetailsValue">
							{typeof value === "object" && value !== null
								? JSON.stringify(value)
								: String(value ?? "-")}
						</span>
					</div>
				))}
			</div>
		</AdminPopup>
	);
}

function RecordFormModal({ title, initialData, fields, submitLabel, onSubmit, onClose }) {
	const [formState, setFormState] = useState(initialData || {});
	const [saving, setSaving] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	useEffect(() => {
		setFormState(initialData || {});
		setErrorMsg("");
	}, [initialData]);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		for (const f of fields) {
			if (f.required && !String(formState[f.name] ?? "").trim()) {
				setErrorMsg(`${f.label} is required.`);
				return;
			}
		}
		setSaving(true);
		try {
			const res = await onSubmit(formState);
			if (res && typeof res.status === "number" && res.status >= 400) {
				throw new Error(res?.data?.message || "Operation failed.");
			}
		} catch (err) {
			setErrorMsg(err?.response?.data?.message || err?.message || "Operation failed.");
		} finally {
			setSaving(false);
		}
	};

	return (
		<AdminPopup
			width={"480px"}
			headingPop={title}
			closePopup={onClose}
			disableClose={false}
			headingAlign="left"
		>
			<form onSubmit={handleSubmit} className="crudModalForm">
				{fields.map((f) => (
					<div key={f.name} className="crudFormField">
						<label className="crudFormLabel">
							{f.label} {f.required ? "*" : ""}
						</label>
						{f.type === "select" ? (
							<select
								value={String(formState[f.name] ?? "")}
								onChange={(e) => {
									const val = f.isBoolean ? e.target.value === "true" : e.target.value;
									setFormState((prev) => ({ ...prev, [f.name]: val }));
								}}
								className="crudFormInput"
							>
								{(f.options || []).map((opt) => (
									<option key={String(opt.value)} value={String(opt.value)}>
										{opt.label}
									</option>
								))}
							</select>
						) : (
							<input
								type={f.type || "text"}
								placeholder={f.placeholder || ""}
								value={formState[f.name] ?? ""}
								onChange={(e) => setFormState((prev) => ({ ...prev, [f.name]: e.target.value }))}
								className="crudFormInput"
							/>
						)}
					</div>
				))}
				{errorMsg && <p className="crudFormError">{errorMsg}</p>}
				<div className="crudFormActions">
					<button type="button" onClick={onClose} className="crudSecondaryBtn">
						Cancel
					</button>
					<button type="submit" disabled={saving} className="crudPrimaryBtn">
						{saving ? "Saving..." : submitLabel}
					</button>
				</div>
			</form>
		</AdminPopup>
	);
}

export function EditRecordModal({ title, record, fields, onSave, onClose }) {
	if (!record) return null;
	const initial = {};
	for (const f of fields) {
		const rawVal = record[f.name];
		initial[f.name] =
			rawVal !== undefined && rawVal !== null
				? rawVal
				: f.defaultValue ?? (f.type === "select" ? f.options?.[0]?.value ?? "" : "");
	}
	return (
		<RecordFormModal
			title={title || "Edit Record"}
			initialData={initial}
			fields={fields}
			submitLabel="Save Changes"
			onSubmit={(values) => onSave(values, record)}
			onClose={onClose}
		/>
	);
}

export function CreateRecordModal({ title, open, fields, onCreate, onClose }) {
	if (!open) return null;
	const initial = {};
	for (const f of fields) {
		initial[f.name] = f.defaultValue ?? (f.options?.[0]?.value ?? "");
	}
	return (
		<RecordFormModal
			title={title || "Create Record"}
			initialData={initial}
			fields={fields}
			submitLabel="Create"
			onSubmit={(values) => onCreate(values)}
			onClose={onClose}
		/>
	);
}

export function ConfirmActionModal({
	open,
	title,
	message,
	confirmLabel = "Confirm",
	danger = false,
	onConfirm,
	onClose,
}) {
	const [processing, setProcessing] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	useEffect(() => {
		setErrorMsg("");
		setProcessing(false);
	}, [open, message]);

	if (!open) return null;

	const handleConfirm = async () => {
		setErrorMsg("");
		setProcessing(true);
		try {
			const res = await onConfirm();
			if (res && typeof res.status === "number" && res.status >= 400) {
				throw new Error(res?.data?.message || "Action failed.");
			}
			onClose();
		} catch (err) {
			setErrorMsg(err?.response?.data?.message || err?.message || "Action failed.");
		} finally {
			setProcessing(false);
		}
	};

	return (
		<AdminPopup
			width={"440px"}
			headingPop={title || "Confirm Action"}
			closePopup={onClose}
			disableClose={processing}
			headingAlign="left"
		>
			<div className="crudModalForm">
				<p style={{ margin: 0, fontSize: "14px", color: "#374151", lineHeight: 1.5 }}>
					{message}
				</p>
				{errorMsg && <p className="crudFormError">{errorMsg}</p>}
				<div className="crudFormActions">
					<button
						type="button"
						onClick={onClose}
						disabled={processing}
						className="crudSecondaryBtn"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={handleConfirm}
						disabled={processing}
						className="crudPrimaryBtn"
						style={danger ? { background: "#dc2626" } : undefined}
					>
						{processing ? "Processing..." : confirmLabel}
					</button>
				</div>
			</div>
		</AdminPopup>
	);
}

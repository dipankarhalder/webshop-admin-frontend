import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Eye, Pencil, Ban, Trash } from "@/ui/wsIcons";
import AdminPopup from "@/shared/adminPopup";
import { WsIcon, Button, FormInput, FormSelect } from "@/ui";
import type {
	ApiActionResponse,
	CrudField,
	CrudFieldValue,
	CrudFormValues,
} from "@/types";

interface RowActionButtonsProps {
	onView?: () => void;
	onEdit?: () => void;
	onSoftDelete?: () => void;
	onDelete?: () => void;
}

export function RowActionButtons({
	onView,
	onEdit,
	onSoftDelete,
	onDelete,
}: RowActionButtonsProps) {
	return (
		<div className="crudActionGroup">
			{onView && (
				<Button
					variant="icon"
					title="View Details"
					onClick={onView}
					className="crudView"
				>
					<WsIcon icon={Eye} />
				</Button>
			)}
			{onEdit && (
				<Button
					variant="icon"
					title="Edit"
					onClick={onEdit}
					className="crudEdit"
				>
					<WsIcon icon={Pencil} />
				</Button>
			)}
			{onSoftDelete && (
				<Button
					variant="icon"
					title="Soft Delete"
					onClick={onSoftDelete}
					className="crudSoftDelete"
				>
					<WsIcon icon={Ban} />
				</Button>
			)}
			{onDelete && (
				<Button
					variant="icon"
					title="Delete Permanently"
					onClick={onDelete}
					className="crudDelete"
				>
					<WsIcon icon={Trash} />
				</Button>
			)}
		</div>
	);
}

interface ViewDetailsModalProps<TRecord extends object> {
	title?: string;
	record: TRecord | null;
	onClose: () => void;
}

export function ViewDetailsModal<TRecord extends object>({
	title,
	record,
	onClose,
}: ViewDetailsModalProps<TRecord>) {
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

interface RecordFormModalProps {
	title: string;
	initialData: CrudFormValues;
	fields: CrudField[];
	submitLabel: string;
	onSubmit: (values: CrudFormValues) => Promise<ApiActionResponse<CrudFormValues> | void>;
	onClose: () => void;
}

function RecordFormModal({
	title,
	initialData,
	fields,
	submitLabel,
	onSubmit,
	onClose,
}: RecordFormModalProps) {
	const [formState, setFormState] = useState<CrudFormValues>(initialData);
	const [saving, setSaving] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	useEffect(() => {
		setFormState(initialData);
		setErrorMsg("");
	}, [initialData]);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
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
				throw new Error(res.data?.message || "Operation failed.");
			}
		} catch (err) {
			const message = err instanceof Error ? err.message : "Operation failed.";
			setErrorMsg(message);
		} finally {
			setSaving(false);
		}
	};

	const setFieldValue = (name: string, value: CrudFieldValue) => {
		setFormState((prev) => ({ ...prev, [name]: value }));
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
				{fields.map((f) =>
					f.type === "select" ? (
						<FormSelect
							key={f.name}
							name={f.name}
							label={f.label}
							required={f.required}
							isBoolean={f.isBoolean}
							value={formState[f.name] ?? ""}
							options={f.options || []}
							onChangeValue={(val) => setFieldValue(f.name, val)}
						/>
					) : (
						<FormInput
							key={f.name}
							name={f.name}
							label={f.label}
							type={f.type || "text"}
							required={f.required}
							placeholder={f.placeholder || ""}
							value={String(formState[f.name] ?? "")}
							onChange={(e) => setFieldValue(f.name, e.target.value)}
						/>
					)
				)}
				{errorMsg && <p className="crudFormError">{errorMsg}</p>}
				<div className="crudFormActions">
					<Button variant="secondary" onClick={onClose}>
						Cancel
					</Button>
					<Button variant="primary" type="submit" disabled={saving}>
						{saving ? "Saving..." : submitLabel}
					</Button>
				</div>
			</form>
		</AdminPopup>
	);
}

interface EditRecordModalProps<TRecord extends object> {
	title?: string;
	record: TRecord | null;
	fields: CrudField[];
	onSave: (values: CrudFormValues, record: TRecord) => Promise<void>;
	onClose: () => void;
}

export function EditRecordModal<TRecord extends object>({
	title,
	record,
	fields,
	onSave,
	onClose,
}: EditRecordModalProps<TRecord>) {
	if (!record) return null;
	const initial: CrudFormValues = {};
	const recordMap = record as Record<string, CrudFieldValue | undefined>;
	for (const f of fields) {
		const rawVal = recordMap[f.name];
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

interface CreateRecordModalProps {
	title?: string;
	open: boolean;
	fields: CrudField[];
	onCreate: (values: CrudFormValues) => Promise<void>;
	onClose: () => void;
}

export function CreateRecordModal({
	title,
	open,
	fields,
	onCreate,
	onClose,
}: CreateRecordModalProps) {
	if (!open) return null;
	const initial: CrudFormValues = {};
	for (const f of fields) {
		initial[f.name] = f.defaultValue ?? f.options?.[0]?.value ?? "";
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

interface ConfirmActionModalProps {
	open: boolean;
	title?: string;
	message?: string;
	confirmLabel?: string;
	danger?: boolean;
	onConfirm?: () => Promise<ApiActionResponse<CrudFormValues> | void>;
	onClose: () => void;
}

export function ConfirmActionModal({
	open,
	title,
	message,
	confirmLabel = "Confirm",
	danger = false,
	onConfirm,
	onClose,
}: ConfirmActionModalProps) {
	const [processing, setProcessing] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	useEffect(() => {
		setErrorMsg("");
		setProcessing(false);
	}, [open, message]);

	if (!open) return null;

	const handleConfirm = async () => {
		if (!onConfirm) return;
		setErrorMsg("");
		setProcessing(true);
		try {
			const res = await onConfirm();
			if (res && typeof res.status === "number" && res.status >= 400) {
				throw new Error(res.data?.message || "Action failed.");
			}
			onClose();
		} catch (err) {
			const errText = err instanceof Error ? err.message : "Action failed.";
			setErrorMsg(errText);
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
					<Button variant="secondary" onClick={onClose} disabled={processing}>
						Cancel
					</Button>
					<Button
						variant={danger ? "danger" : "primary"}
						onClick={handleConfirm}
						disabled={processing}
					>
						{processing ? "Processing..." : confirmLabel}
					</Button>
				</div>
			</div>
		</AdminPopup>
	);
}

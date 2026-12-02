import type { ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";

export type CrudFieldValue = string | number | boolean;
export type CrudFormValues = Record<string, CrudFieldValue>;

export interface ApiResponse<TData = CrudFormValues[]> {
	status: number;
	data?: TData;
	message?: string;
}

export interface ApiActionResponse<TData = CrudFormValues[]> {
	status: number;
	data?: ApiResponse<TData>;
}

export interface GameOption {
	value: string;
	label: string;
}

export interface CrudFieldOption {
	value: string | boolean;
	label: string;
}

export interface CrudField {
	name: string;
	label: string;
	type?: "text" | "email" | "number" | "password" | "select";
	required?: boolean;
	placeholder?: string;
	defaultValue?: CrudFieldValue;
	isBoolean?: boolean;
	options?: CrudFieldOption[];
}

export interface LayoutProps {
	title?: string;
	description?: string;
}

export interface BaseRecord {
	_id?: string;
	createdAt?: string;
	updatedAt?: string;
}

export interface GameRecord extends BaseRecord {
	game_xsolla_id: string;
	game_xsolla_name: string;
	game_xsolla_desc?: string;
	game_xsolla_status?: string;
}

export interface ItemRecord extends BaseRecord {
	game_xsolla_id?: string;
	virtual_item_sku: string;
	virtual_item_name: string;
	virtual_item_desc?: string;
	virtual_item_status?: boolean;
	is_show_in_store?: boolean;
}

export interface BundleRecord extends BaseRecord {
	game_xsolla_id?: string;
	bundle_sku: string;
	bundle_name: string;
	bundle_desc?: string;
	bundle_status?: boolean;
	is_show_in_store?: boolean;
}

export interface CurrencyRecord extends BaseRecord {
	game_xsolla_id?: string;
	currency_sku: string;
	currency_name: string;
	description?: string;
	is_enabled?: boolean;
	is_free?: boolean;
}

export interface AttributeValueItem {
	id?: string;
	external_id?: string;
	value?: string | { en?: string };
}

export interface AttributeRecord extends BaseRecord {
	game_xsolla_id?: string;
	external_id: string;
	attribute_name: string;
	attribute_status?: string;
	category_name?: string;
	values?: AttributeValueItem[];
}

export interface TransactionRecord extends BaseRecord {
	order_id: string;
	game_xsolla_id?: string;
	user_id?: string;
	item_sku?: string;
	amount?: number;
	currency?: string;
	status?: string;
}

export interface UserRecord extends BaseRecord {
	email: string;
	username: string;
	status?: string;
	is_tagged?: boolean;
}

export interface ConfirmActionState {
	title: string;
	message: string;
	confirmLabel: string;
	danger: boolean;
	onConfirm: () => Promise<ApiActionResponse<CrudFormValues> | void>;
}

export interface UseCrudModuleOptions<TRecord> {
	queryKey: string[];
	invalidateKeys?: string[][];
	fetchItems: () => Promise<TRecord[]>;
	createItem?: (values: CrudFormValues) => Promise<ApiActionResponse<CrudFormValues> | void>;
	editItem?: (values: CrudFormValues, record: TRecord) => Promise<ApiActionResponse<CrudFormValues> | void>;
	softDeleteItem?: (record: TRecord) => Promise<ApiActionResponse<CrudFormValues> | void>;
	deleteItem?: (record: TRecord) => Promise<ApiActionResponse<CrudFormValues> | void>;
}

export interface UseCrudModuleResult<TRecord> {
	items: TRecord[];
	isLoading: boolean;
	createOpen: boolean;
	setCreateOpen: (open: boolean) => void;
	viewRecord: TRecord | null;
	setViewRecord: (record: TRecord | null) => void;
	editRecord: TRecord | null;
	setEditRecord: (record: TRecord | null) => void;
	confirmAction: ConfirmActionState | null;
	setConfirmAction: (action: ConfirmActionState | null) => void;
	handleCreate: (values: CrudFormValues) => Promise<void>;
	handleSaveEdit: (values: CrudFormValues, record: TRecord) => Promise<void>;
	requestSoftDelete: (record: TRecord, label: string, title?: string, confirmLabel?: string) => void;
	requestDelete: (record: TRecord, label: string, title?: string) => void;
}

export interface CrudManagePageProps<TRecord extends object> {
	layoutTitle: string;
	headingTitle: string;
	breadcrumb: string;
	createButtonLabel?: string;
	createModalTitle?: string;
	viewModalTitle: string;
	editModalTitle: string;
	searchPlaceholder: string;
	emptyMessage: string;
	createFields?: CrudField[];
	editFields: CrudField[];
	columns: ColumnDef<TRecord>[];
	crud: UseCrudModuleResult<TRecord>;
	customHeader?: ReactNode;
	extraContent?: ReactNode;
}

export interface UseDisclosureResult {
	isOpen: boolean;
	open: () => void;
	close: () => void;
	toggle: () => void;
}

export interface UsePasswordVisibilityResult {
	visible: boolean;
	inputType: "text" | "password";
	toggle: () => void;
}

export interface UseActiveGameResult {
	gameId: string | null;
	gameLabel: string;
	isResolving: boolean;
	refreshGameId: () => Promise<string | null>;
}

export interface UseDynamicFieldArrayResult<TItem extends object> {
	items: TItem[];
	setItems: (items: TItem[]) => void;
	addRow: (emptyItem: TItem) => void;
	removeRow: (index: number) => void;
	updateRowField: <K extends keyof TItem>(index: number, field: K, value: TItem[K]) => void;
	resetRows: (initial: TItem[]) => void;
}

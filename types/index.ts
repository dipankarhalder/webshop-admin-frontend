import type { ReactElement, ReactNode } from "react";
import type { NextPage } from "next";
import type { ColumnDef } from "@tanstack/react-table";

export type NextPageWithLayout<P = Record<string, never>, IP = P> = NextPage<P, IP> & {
	getLayout?: (page: ReactElement) => ReactNode;
};

export interface ApiPaginationMeta {
	page: number;
	limit: number;
	total: number;
	pages: number;
}

export interface PaginatedFetchResult<TRecord> {
	items: TRecord[];
	pagination?: ApiPaginationMeta;
}

export interface ServerPaginationProps {
	pageIndex: number;
	pageSize: number;
	totalCount: number;
	pageCount: number;
	isFetching?: boolean;
	onPageChange: (pageIndex: number) => void;
	onPageSizeChange: (pageSize: number) => void;
}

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
	queryKey: Array<string | number>;
	invalidateKeys?: Array<Array<string | number>>;
	enabled?: boolean;
	initialPageSize?: number;
	fetchItems?: () => Promise<TRecord[]>;
	fetchPage?: (params: { page: number; limit: number }) => Promise<PaginatedFetchResult<TRecord>>;
	fetchDetails?: (record: TRecord) => Promise<TRecord | null>;
	createItem?: (values: CrudFormValues) => Promise<ApiActionResponse<CrudFormValues> | void>;
	editItem?: (values: CrudFormValues, record: TRecord) => Promise<ApiActionResponse<CrudFormValues> | void>;
	softDeleteItem?: (record: TRecord) => Promise<ApiActionResponse<CrudFormValues> | void>;
	deleteItem?: (record: TRecord) => Promise<ApiActionResponse<CrudFormValues> | void>;
}

export interface UseCrudModuleResult<TRecord> {
	items: TRecord[];
	totalCount: number;
	isLoading: boolean;
	isError: boolean;
	errorMessage: string;
	refetch: () => void;
	serverPagination?: ServerPaginationProps;
	createOpen: boolean;
	setCreateOpen: (open: boolean) => void;
	viewRecord: TRecord | null;
	viewLoading: boolean;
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
	layoutTitle?: string;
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

export interface CountryOption {
	code: string;
	name: string;
	dialCode: string;
	flag: string;
}

export interface RegisterPayload {
	first_name: string;
	last_name: string;
	admin_email: string;
	admin_password: string;
	country: string;
	country_code: string;
	phone: string;
}

import type {
	ButtonHTMLAttributes,
	CSSProperties,
	ChangeEventHandler,
	ComponentType,
	InputHTMLAttributes,
	SVGProps,
} from "react";
import type { AxiosRequestConfig } from "axios";

export type ButtonVariant = "primary" | "secondary" | "danger" | "create" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	children: ReactNode;
}

export interface FormInputProps {
	label?: string;
	name?: string;
	type?: string;
	value: string | number;
	placeholder?: string;
	required?: boolean;
	className?: string;
	onChange: ChangeEventHandler<HTMLInputElement>;
}

export interface FormSelectProps {
	label?: string;
	name?: string;
	value: CrudFieldValue;
	options: CrudFieldOption[];
	required?: boolean;
	isBoolean?: boolean;
	placeholder?: string;
	className?: string;
	onChangeValue: (value: CrudFieldValue) => void;
}

export interface StatusBadgeProps {
	label: string;
	active?: boolean;
	children?: ReactNode;
}

export interface CsvExportButtonProps<TRecord extends object> {
	data: TRecord[];
	filename: string;
	label?: string;
	fetchData?: () => Promise<TRecord[]>;
}

export interface PageHeadingProps {
	title: string;
	count?: number;
	showCount?: boolean;
	breadcrumb?: string;
	actions?: ReactNode;
	variant?: "default" | "form" | "items";
	backHref?: string;
	backLabel?: string;
}

export interface PasswordInputProps
	extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
	label?: string;
	errorMessage?: string;
	hasError?: boolean;
}

export interface DropdownOption {
	value: string;
	label: string;
}

export interface DropdownSelectProps {
	data: Array<string | DropdownOption>;
	value?: string;
	initItem?: string;
	emptyLabel?: string;
	className?: string;
	onSelect?: (option: DropdownOption) => void;
}

export interface NumericInputProps {
	label?: string;
	name?: string;
	value: string | number;
	placeholder?: string;
	allowDecimal?: boolean;
	required?: boolean;
	className?: string;
	onChangeValue: (value: string) => void;
}

export type WsIconSvgProps = SVGProps<SVGSVGElement>;
export type WsIconComponent = ComponentType<WsIconSvgProps>;

export interface WsIconProps extends WsIconSvgProps {
	icon: WsIconComponent;
	size?: number | string;
}

export interface CountrySelectProps {
	value: string;
	onChange: (country: CountryOption) => void;
	countries?: CountryOption[];
}

export interface StatusConfirmPopupProps {
	open: boolean;
	width?: string;
	headingPop?: string;
	message: string;
	icon?: ReactNode;
	actionLabel?: string;
	onAction?: () => void;
	onClose?: () => void;
	disableClose?: boolean;
}

export interface TanStackDataTableProps<TRecord extends object> {
	data: TRecord[];
	columns: ColumnDef<TRecord>[];
	searchPlaceholder?: string;
	emptyMessage?: string;
	initialPageSize?: number;
	serverPagination?: ServerPaginationProps;
}

export interface RowActionButtonsProps {
	onView?: () => void;
	onEdit?: () => void;
	onSoftDelete?: () => void;
	onDelete?: () => void;
}

export interface ViewDetailsModalProps<TRecord extends object> {
	title?: string;
	record: TRecord | null;
	loading?: boolean;
	onClose: () => void;
}

export interface RecordFormModalProps {
	title: string;
	initialData: CrudFormValues;
	fields: CrudField[];
	submitLabel: string;
	onSubmit: (values: CrudFormValues) => Promise<ApiActionResponse<CrudFormValues> | void>;
	onClose: () => void;
}

export interface EditRecordModalProps<TRecord extends object> {
	title?: string;
	record: TRecord | null;
	fields: CrudField[];
	onSave: (values: CrudFormValues, record: TRecord) => Promise<void>;
	onClose: () => void;
}

export interface CreateRecordModalProps {
	title?: string;
	open: boolean;
	fields: CrudField[];
	onCreate: (values: CrudFormValues) => Promise<void>;
	onClose: () => void;
}

export interface ConfirmActionModalProps {
	open: boolean;
	title?: string;
	message?: string;
	confirmLabel?: string;
	danger?: boolean;
	onConfirm?: () => Promise<ApiActionResponse<CrudFormValues> | void>;
	onClose: () => void;
}

export interface AdminPopupProps {
	width?: string;
	headingPop?: string;
	children: ReactNode;
	closePopup?: () => void;
	disableClose?: boolean;
	headingAlign?: CSSProperties["textAlign"];
}

export interface CategoryValueRow {
	external_id: string;
	value: string;
}

export interface CurrencySelectProps {
	data?: string[];
	initItem?: string;
	getItemData?: (item: string) => void;
}

export interface HeaderItemsProps {
	csvlistdownload: ItemRecord[];
	listItems: number;
	fetchExportData?: () => Promise<ItemRecord[]>;
}

export interface HeaderBundleProps {
	csvlistdownload: BundleRecord[];
	listBundles: number;
	fetchExportData?: () => Promise<BundleRecord[]>;
}

export interface AdminUserInfo {
	admin_user_email: string;
	id?: string;
	first_name?: string;
	last_name?: string;
}

export interface AuthAdminContextValue {
	isLogin: boolean;
	isRegistering: boolean;
	userInfo: AdminUserInfo | null;
	isLoadUserInfo: boolean;
	toastMessage: string;
	toastOpen: boolean;
	loadGames: boolean;
	dropDownGames: DropdownOption[];
	activeGame: GameOption | null;
	isGameResolved: boolean;
	closeToast: () => void;
	handle_signin: (payload: { admin_email: string; admin_password: string }) => void;
	handle_signup: (
		payload: RegisterPayload,
		setupSecret?: string,
		isInternalAdmin?: boolean
	) => Promise<boolean>;
	handle_valid_user: () => void;
	handle_signout: () => Promise<void>;
	getDropGames: () => void;
	selectActiveGame: (game: GameOption) => void;
}

export interface RegisterFormValues {
	first_name: string;
	last_name: string;
	email: string;
	password: string;
	phone: string;
}

export interface RetryableRequestConfig extends AxiosRequestConfig {
	_retry?: boolean;
}

export interface BundleContentRow {
	sku: string;
	quantity: string;
}

export interface BundleContentPayloadItem {
	sku: string;
	quantity: number;
}

export interface FormBundleContentProps {
	onChangeContent: (items: BundleContentPayloadItem[]) => void;
}

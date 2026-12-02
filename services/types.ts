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
	type?: string;
	required?: boolean;
	placeholder?: string;
	defaultValue?: string | boolean;
	isBoolean?: boolean;
	options?: CrudFieldOption[];
}

export interface LayoutProps {
	title?: string;
	description?: string;
}

export interface GameRecord {
	_id?: string;
	game_xsolla_id: string;
	game_xsolla_name: string;
	game_xsolla_desc?: string;
	game_xsolla_status?: string;
	createdAt?: string;
	updatedAt?: string;
	[key: string]: unknown;
}

export interface ItemRecord {
	_id?: string;
	game_xsolla_id?: string;
	virtual_item_sku: string;
	virtual_item_name: string;
	virtual_item_desc?: string;
	virtual_item_status?: boolean;
	is_show_in_store?: boolean;
	createdAt?: string;
	[key: string]: unknown;
}

export interface BundleRecord {
	_id?: string;
	game_xsolla_id?: string;
	bundle_sku: string;
	bundle_name: string;
	bundle_desc?: string;
	bundle_status?: boolean;
	is_show_in_store?: boolean;
	createdAt?: string;
	[key: string]: unknown;
}

export interface CurrencyRecord {
	_id?: string;
	game_xsolla_id?: string;
	currency_sku: string;
	currency_name: string;
	description?: string;
	is_enabled?: boolean;
	is_free?: boolean;
	createdAt?: string;
	[key: string]: unknown;
}

export interface AttributeRecord {
	_id?: string;
	game_xsolla_id?: string;
	external_id: string;
	attribute_name: string;
	attribute_status?: string;
	values?: unknown[];
	createdAt?: string;
	[key: string]: unknown;
}

export interface TransactionRecord {
	_id?: string;
	order_id: string;
	item_sku?: string;
	amount?: number;
	currency?: string;
	status?: string;
	createdAt?: string;
	[key: string]: unknown;
}

export interface UserRecord {
	_id?: string;
	email: string;
	username: string;
	status?: string;
	is_tagged?: boolean;
	createdAt?: string;
	[key: string]: unknown;
}

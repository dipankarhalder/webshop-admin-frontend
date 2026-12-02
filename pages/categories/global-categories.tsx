import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { getAdminLayout } from "@/layout/adminLayout";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCrudModule } from "@/hooks/useCrudModule";
import { useToast } from "@/hooks/useToast";
import HeadingGcategory from "@/globalCategory/headingGcategory";
import ListMoreCategory from "@/globalCategory/listMoreCategory";
import AddGcategory from "@/globalCategory/addGcategory";
import AddGcatValue from "@/globalCategory/addGcatValue";
import { Toast } from "@/shared/toast";
import { get_all_attribute_items } from "@/actions/attribute";
import { view_global_category } from "@/actions/globalCategory";
import {
	edit_attribute_item,
	soft_delete_attribute_item,
	delete_attribute_item,
} from "@/actions/crud";
import { extractPaginationMeta } from "@/actions/pagination";
import { formatDate } from "../../utils/formatDate";
import type { AttributeRecord, CrudField, NextPageWithLayout } from "@/types";

const ATTR_EDIT_FIELDS: CrudField[] = [
	{ name: "attribute_name", label: "Attribute / Category Name" },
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

const GlobalCategories: NextPageWithLayout = () => {
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();
	const [openAddCategory, setOpenAddCategory] = useState(false);
	const [openGcatValue, setOpenGcatValue] = useState(false);

	const showSuccessToast = (message: string) => {
		openToast();
		isToastMessage(message);
	};

	const { gameId, isResolving } = useActiveGame();
	const queryKey = useMemo(() => ["attributes", "global", gameId || ""], [gameId]);
	const invalidateKeys = useMemo(() => [["attributes"]], []);

	const [moreList, setMoreList] = useState<AttributeRecord | null>(null);
	const [openMoreListPop, setOpenMoreListPop] = useState(false);

	const handleViewValues = async (record: AttributeRecord) => {
		setMoreList(record);
		setOpenMoreListPop(true);
		const res = await view_global_category(
			record.external_id,
			record.game_xsolla_id || gameId || undefined
		);
		if (res?.status === 200 && res.data?.data) {
			setMoreList(res.data.data);
		}
	};

	const crud = useCrudModule<AttributeRecord>({
		queryKey,
		invalidateKeys,
		enabled: !isResolving,
		fetchPage: async ({ page, limit }) => {
			if (!gameId) return { items: [] };
			const res = await get_all_attribute_items({ game_xsolla_id: gameId, page, limit });
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load categories");
			const items: AttributeRecord[] = res.data?.data || [];
			return {
				items,
				pagination: extractPaginationMeta(res.data?.pagination, page, limit, items.length),
			};
		},
		fetchDetails: async (record) => {
			const res = await view_global_category(
				record.external_id,
				record.game_xsolla_id || gameId || undefined
			);
			return res?.status === 200 ? res.data?.data || null : null;
		},
		editItem: (values, record) =>
			edit_attribute_item({ external_id: record.external_id, ...values }),
		softDeleteItem: (record) => soft_delete_attribute_item(record.external_id),
		deleteItem: (record) => delete_attribute_item(record.external_id),
	});

	const columns = useMemo<ColumnDef<AttributeRecord>[]>(
		() => [
			{
				accessorKey: "attribute_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.attribute_name}</b>,
			},
			{ accessorKey: "external_id", header: "External ID" },
			{
				id: "valuesCount",
				header: "Values",
				accessorFn: (row) => (row.values || []).length,
				cell: ({ row }) => (
					<button
						type="button"
						onClick={() => void handleViewValues(row.original)}
						style={{
							background: "none",
							border: "none",
							color: "#4f46e5",
							cursor: "pointer",
							fontWeight: 600,
							padding: 0,
							textDecoration: "underline",
						}}
					>
						{(row.original.values || []).length} values
					</button>
				),
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ row }) => formatDate(row.original.createdAt),
			},
			{
				id: "status",
				accessorKey: "attribute_status",
				header: "Status & Actions",
				enableSorting: false,
				cell: ({ row }) => {
					const item = row.original;
					const statusLabel =
						item.attribute_status === "Y"
							? "Active"
							: item.attribute_status === "D"
							? "Deleted"
							: "Inactive";
					return (
						<StatusBadge label={statusLabel} active={item.attribute_status === "Y"}>
							<RowActionButtons
								onView={() => crud.setViewRecord(item)}
								onEdit={() => crud.setEditRecord(item)}
								onSoftDelete={() => crud.requestSoftDelete(item, item.attribute_name, "Soft Delete Category")}
								onDelete={() => crud.requestDelete(item, item.attribute_name, "Delete Category Permanently")}
							/>
						</StatusBadge>
					);
				},
			},
		],
		[crud]
	);

	return (
		<CrudManagePage<AttributeRecord>
			headingTitle="List of Global Categories"
			breadcrumb="... / Categories / Global Categories"
			viewModalTitle="Category Details"
			editModalTitle="Edit Category"
			searchPlaceholder="Search global categories..."
			emptyMessage="No categories found"
			editFields={ATTR_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={
				<HeadingGcategory
					listCount={crud.totalCount}
					onOpenAddCategory={() => setOpenAddCategory(true)}
					onOpenAddCatValue={() => setOpenGcatValue(true)}
				/>
			}
			extraContent={
				<>
					{openMoreListPop && (
						<ListMoreCategory
							moreList={moreList}
							closeMorePopup={() => {
								setOpenMoreListPop(false);
								setMoreList(null);
							}}
						/>
					)}
					{openAddCategory && (
						<AddGcategory
							onClose={() => setOpenAddCategory(false)}
							onSuccess={showSuccessToast}
						/>
					)}
					{openGcatValue && (
						<AddGcatValue
							onClose={() => setOpenGcatValue(false)}
							onSuccess={showSuccessToast}
						/>
					)}
					{toastOpen && (
						<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="success" />
					)}
				</>
			}
		/>
	);
};

GlobalCategories.getLayout = getAdminLayout({
	title: "Global Categories",
	description: "Global Categories",
});

export default GlobalCategories;

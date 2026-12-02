import moment from "moment";
import { useContext, useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import CrudManagePage from "@/shared/CrudManagePage";
import { RowActionButtons } from "@/shared/CrudActionModals";
import { StatusBadge } from "@/ui";
import { useCrudModule } from "@/hooks/useCrudModule";
import HeadingGcategory from "@/globalCategory/headingGcategory";
import ListMoreCategory from "@/globalCategory/listMoreCategory";
import AddGcategory from "@/globalCategory/addGcategory";
import AddGcatValue from "@/globalCategory/addGcatValue";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import { Toast } from "@/shared/toast";
import { get_all_attribute_items } from "@/actions/attribute";
import {
	edit_attribute_item,
	soft_delete_attribute_item,
	delete_attribute_item,
} from "@/actions/crud";
import type { AttributeRecord, CrudField } from "@/types";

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

export default function GlobalCategories() {
	const {
		openGcatValue,
		openAddCategory,
		toastMessage,
		toastOpen,
		closeToast,
	} = useContext(GlobalCategoryContext);

	const [moreList, setMoreList] = useState<AttributeRecord | null>(null);
	const [openMoreListPop, setOpenMoreListPop] = useState(false);

	const crud = useCrudModule<AttributeRecord>({
		queryKey: ["attributes", "global"],
		invalidateKeys: [["attributes"]],
		fetchItems: async () => {
			const res = await get_all_attribute_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load categories");
			return res.data?.data || [];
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
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ row }) =>
					row.original.createdAt ? moment(row.original.createdAt).format("YYYY-MM-DD") : "-",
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
			layoutTitle="Global Categories"
			headingTitle="List of Global Categories"
			breadcrumb="... / Categories / Global Categories"
			viewModalTitle="Category Details"
			editModalTitle="Edit Category"
			searchPlaceholder="Search global categories..."
			emptyMessage="No categories found"
			editFields={ATTR_EDIT_FIELDS}
			columns={columns}
			crud={crud}
			customHeader={<HeadingGcategory listCount={crud.items.length} />}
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
					{openAddCategory && <AddGcategory />}
					{openGcatValue && <AddGcatValue />}
					{toastOpen && (
						<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="success" />
					)}
				</>
			}
		/>
	);
}

import moment from "moment";
import { useEffect, useContext, useMemo, useState, Fragment } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import HeadingGcategory from "@/globalCategory/headingGcategory";
import ListMoreCategory from "@/globalCategory/listMoreCategory";
import AddGcategory from "@/globalCategory/addGcategory";
import AddGcatValue from "@/globalCategory/addGcatValue";
import { redirectToLogin } from "@/config/coreFunc";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import { Toast } from "@/shared/toast";
import { get_all_attribute_items } from "@/actions/attribute";
import {
	edit_attribute_item,
	soft_delete_attribute_item,
	delete_attribute_item,
} from "@/actions/crud";
import {
	RowActionButtons,
	ViewDetailsModal,
	EditRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";

const ATTR_EDIT_FIELDS = [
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
	const queryClient = useQueryClient();
	const {
		openGcatValue,
		openAddCategory,
		toastMessage,
		toastOpen,
		closeToast,
	} = useContext(GlobalCategoryContext);

	const [moreList, setMoreList] = useState(null);
	const [openMoreListPop, setOpenMoreListPop] = useState(false);
	const [viewRecord, setViewRecord] = useState(null);
	const [editRecord, setEditRecord] = useState(null);
	const [confirmAction, setConfirmAction] = useState(null);

	const closeMorePopup = () => setOpenMoreListPop(false);

	useEffect(() => {
		redirectToLogin();
	}, []);

	const { data: attributes = [], isLoading } = useQuery({
		queryKey: ["attributes", "global"],
		queryFn: async () => {
			const res = await get_all_attribute_items();
			if (res?.status !== 200) throw new Error(res?.data?.message || "Failed to load categories");
			return res.data?.data || [];
		},
	});

	const editMutation = useMutation({
		mutationFn: ({ values, record }: { values: Record<string, any>; record: any }) =>
			edit_attribute_item({
				external_id: record.external_id,
				...values,
			}),
		onSuccess: () => {
			setEditRecord(null);
			queryClient.invalidateQueries({ queryKey: ["attributes"] });
		},
	});

	const softDeleteMutation = useMutation({
		mutationFn: (record: any) => soft_delete_attribute_item(record.external_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["attributes"] }),
	});

	const deleteMutation = useMutation({
		mutationFn: (record: any) => delete_attribute_item(record.external_id),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["attributes"] }),
	});

	const columns = useMemo(
		() => [
			{
				accessorKey: "attribute_name",
				header: "Name",
				cell: ({ row }) => <b>{row.original.attribute_name}</b>,
			},
			{
				accessorKey: "external_id",
				header: "External ID",
			},
			{
				id: "valuesCount",
				header: "Values",
				accessorFn: (row) => (row.values || []).length,
			},
			{
				accessorKey: "createdAt",
				header: "Created",
				cell: ({ getValue }) => (getValue() ? moment(getValue()).format("YYYY-MM-DD") : "-"),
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
						<div className={item.attribute_status === "Y" ? "tableStatus active" : "tableStatus"}>
							<p>{statusLabel}</p>
							<RowActionButtons
								onView={() => setViewRecord(item)}
								onEdit={() => setEditRecord(item)}
								onSoftDelete={() =>
									setConfirmAction({
										title: "Soft Delete Category",
										message: `Are you sure you want to soft delete "${item.attribute_name}"?`,
										confirmLabel: "Soft Delete",
										danger: false,
										onConfirm: () => softDeleteMutation.mutateAsync(item),
									})
								}
								onDelete={() =>
									setConfirmAction({
										title: "Delete Category Permanently",
										message: `Permanently delete "${item.attribute_name}"? This action cannot be undone.`,
										confirmLabel: "Delete",
										danger: true,
										onConfirm: () => deleteMutation.mutateAsync(item),
									})
								}
							/>
						</div>
					);
				},
			},
		],
		[softDeleteMutation, deleteMutation]
	);

	return (
		<AdminLayout
			layoutProps={{
				title: "Global Categories",
				description: "Global Categories",
			}}
		>
			<div className="allPageCover">
				{!isLoading ? (
					<Fragment>
						<HeadingGcategory listCount={attributes.length} />
						<div className="pageBody">
							<TanStackDataTable
								data={attributes}
								columns={columns}
								searchPlaceholder="Search global categories..."
								emptyMessage="No categories found"
							/>
						</div>
					</Fragment>
				) : (
					<AdminLoading />
				)}
			</div>
			{openMoreListPop && (
				<ListMoreCategory moreList={moreList} closeMorePopup={closeMorePopup} />
			)}
			{openAddCategory && <AddGcategory />}
			{openGcatValue && <AddGcatValue />}
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="success" />
			)}
			<ViewDetailsModal title="Category Details" record={viewRecord} onClose={() => setViewRecord(null)} />
			<EditRecordModal
				title="Edit Category"
				record={editRecord}
				fields={ATTR_EDIT_FIELDS}
				onSave={(values, record) => editMutation.mutateAsync({ values, record })}
				onClose={() => setEditRecord(null)}
			/>
			<ConfirmActionModal
				open={Boolean(confirmAction)}
				title={confirmAction?.title}
				message={confirmAction?.message}
				confirmLabel={confirmAction?.confirmLabel}
				danger={confirmAction?.danger}
				onConfirm={confirmAction?.onConfirm}
				onClose={() => setConfirmAction(null)}
			/>
		</AdminLayout>
	);
}

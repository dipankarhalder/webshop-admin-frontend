import { Plus } from "@/ui/wsIcons";
import AdminLayout from "@/layout/adminLayout";
import AdminLoading from "@/shared/adminLoading";
import TanStackDataTable from "@/shared/TanStackDataTable";
import { WsIcon, Button, PageHeading } from "@/ui";
import {
	CreateRecordModal,
	ViewDetailsModal,
	EditRecordModal,
	ConfirmActionModal,
} from "@/shared/CrudActionModals";
import type { CrudManagePageProps } from "@/types";

export default function CrudManagePage<TRecord extends object>({
	layoutTitle,
	headingTitle,
	breadcrumb,
	createButtonLabel,
	createModalTitle,
	viewModalTitle,
	editModalTitle,
	searchPlaceholder,
	emptyMessage,
	createFields,
	editFields,
	columns,
	crud,
	customHeader,
	extraContent,
}: CrudManagePageProps<TRecord>) {
	return (
		<AdminLayout layoutProps={{ title: layoutTitle, description: layoutTitle }}>
			<div className="allPageCover">
				{customHeader ? (
					customHeader
				) : (
					<PageHeading
						title={headingTitle}
						count={crud.items.length}
						showCount={!crud.isLoading}
						breadcrumb={breadcrumb}
						actions={
							createFields &&
							createButtonLabel && (
								<Button variant="create" onClick={() => crud.setCreateOpen(true)}>
									<WsIcon icon={Plus} /> {createButtonLabel}
								</Button>
							)
						}
					/>
				)}
				<div className="pageBody">
					{!crud.isLoading ? (
						<TanStackDataTable<TRecord>
							data={crud.items}
							columns={columns}
							searchPlaceholder={searchPlaceholder}
							emptyMessage={emptyMessage}
						/>
					) : (
						<AdminLoading />
					)}
				</div>
			</div>
			{extraContent}
			{createFields && (
				<CreateRecordModal
					title={createModalTitle || "Create Record"}
					open={crud.createOpen}
					fields={createFields}
					onCreate={crud.handleCreate}
					onClose={() => crud.setCreateOpen(false)}
				/>
			)}
			<ViewDetailsModal<TRecord>
				title={viewModalTitle}
				record={crud.viewRecord}
				onClose={() => crud.setViewRecord(null)}
			/>
			<EditRecordModal<TRecord>
				title={editModalTitle}
				record={crud.editRecord}
				fields={editFields}
				onSave={crud.handleSaveEdit}
				onClose={() => crud.setEditRecord(null)}
			/>
			<ConfirmActionModal
				open={Boolean(crud.confirmAction)}
				title={crud.confirmAction?.title}
				message={crud.confirmAction?.message}
				confirmLabel={crud.confirmAction?.confirmLabel}
				danger={crud.confirmAction?.danger}
				onConfirm={crud.confirmAction?.onConfirm}
				onClose={() => crud.setConfirmAction(null)}
			/>
		</AdminLayout>
	);
}

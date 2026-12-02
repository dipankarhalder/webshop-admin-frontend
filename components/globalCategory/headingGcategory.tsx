import { WsIcon, PageHeading } from "@/ui";
import { PlusSm } from "@/ui/wsIcons";

export default function HeadingGcategory({
	listCount,
	onOpenAddCategory,
	onOpenAddCatValue,
}: {
	listCount: number;
	onOpenAddCategory: () => void;
	onOpenAddCatValue: () => void;
}) {
	return (
		<PageHeading
			title="List of Global Categories"
			count={listCount}
			breadcrumb="... / Categories / Global Categories"
			actions={
				<>
					<div className="appDownloadBtn" onClick={onOpenAddCategory}>
						<WsIcon icon={PlusSm} /> <p>Add Category</p>
					</div>
					<div className="appAddUserBtn" onClick={onOpenAddCatValue}>
						<WsIcon icon={PlusSm} /> <p>Add Category Value</p>
					</div>
				</>
			}
		/>
	);
}

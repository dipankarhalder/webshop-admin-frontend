import Link from "next/link";
import { PlusSm } from "@/ui/wsIcons";
import { ADDITEM } from "@/config/coreRoute";
import { WsIcon, CsvExportButton, PageHeading } from "@/ui";
import type { ItemRecord } from "@/types";

interface HeaderItemsProps {
	csvlistdownload: ItemRecord[];
	listItems: number;
}

export default function HeaderItems({ csvlistdownload, listItems }: HeaderItemsProps) {
	return (
		<PageHeading
			title="Manage List of Items"
			count={listItems ?? 0}
			breadcrumb="... / Items / Manage Items"
			actions={
				<>
					<CsvExportButton data={csvlistdownload} filename="itemsData" />
					<Link href={ADDITEM} className="appAddUserBtn">
						<WsIcon icon={PlusSm} />
						<p>Add Items</p>
					</Link>
				</>
			}
		/>
	);
}

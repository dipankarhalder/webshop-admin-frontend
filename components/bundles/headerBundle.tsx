import Link from "next/link";
import { PlusSm } from "@/ui/wsIcons";
import { ADDBUNDLE } from "@/config/coreRoute";
import { WsIcon, CsvExportButton, PageHeading } from "@/ui";
import type { BundleRecord } from "@/types";

interface HeaderBundleProps {
	csvlistdownload: BundleRecord[];
	listBundles: number;
}

export default function HeaderBundle({ csvlistdownload, listBundles }: HeaderBundleProps) {
	return (
		<PageHeading
			title="Manage List of Bundles"
			count={listBundles ?? 0}
			breadcrumb="... / Bundles / Manage Bundles"
			actions={
				<>
					<CsvExportButton data={csvlistdownload} filename="bundleData" />
					<Link href={ADDBUNDLE} className="appAddUserBtn">
						<WsIcon icon={PlusSm} /> <p>Add Bundle</p>
					</Link>
				</>
			}
		/>
	);
}

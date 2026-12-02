import csvDownload from "json-to-csv-export";
import Link from "next/link";
import { ADDITEM } from "@/config/coreRoute";
import { HiOutlineInboxIn, HiPlusSm } from "react-icons/hi";

export default function HeaderItems({ csvlistdownload, listItems }) {
	const handleDownloadCsv = () => {
		if (!Array.isArray(csvlistdownload) || csvlistdownload.length === 0) return;
		csvDownload({
			data: csvlistdownload,
			filename: "itemsData",
		});
	};

	return (
		<div className="pageHeading">
			<div className="appPageHeadingLeft">
				<h2>
					Manage List of Items
					<b>{listItems ?? 0} items</b>
				</h2>
				<div className="appBradecum">... / Items / Manage Items</div>
			</div>
			<div className="appFilterTableItem">
				<div className="appDownloadBtn" onClick={handleDownloadCsv}>
					<HiOutlineInboxIn />
					<p>Download CSV</p>
				</div>
				<Link href={ADDITEM} className="appAddUserBtn">
					<HiPlusSm />
					<p>Add Items</p>
				</Link>
			</div>
		</div>
	);
}

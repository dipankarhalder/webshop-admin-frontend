import csvDownload from "json-to-csv-export";
import Link from "next/link";
import { ADDITEM } from "@/config/coreRoute";
import { HiOutlineInboxIn, HiPlusSm } from "react-icons/hi";

export default function HeaderItems({ csvlistdownload, listItems }) {
	const downloadCsv = {
		data: csvlistdownload,
		filename: "itemsData",
	};

	return (
		<div className="pageHeading">
			<div className="appPageHeadingLeft">
				<h2>
					Manage List of Items
					<b>{listItems} items</b>
				</h2>
				<div className="appBradecum">... / Items / Manage Items</div>
			</div>
			<div className="appFilterTableItem">
				<div className="appDownloadBtn" onClick={() => csvDownload(downloadCsv)}>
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

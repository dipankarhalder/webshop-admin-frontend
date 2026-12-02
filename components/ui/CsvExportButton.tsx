import { useState } from "react";
import { WsIcon } from "./WsIcon";
import { InboxIn } from "./wsIcons";
import { downloadCsv } from "../../utils/exportData";
import type { CsvExportButtonProps } from "@/types";

export function CsvExportButton<TRecord extends object>({
	data,
	filename,
	label = "Download CSV",
	fetchData,
}: CsvExportButtonProps<TRecord>) {
	const [exporting, setExporting] = useState(false);

	const handleExport = async () => {
		if (exporting) return;
		if (!fetchData) {
			downloadCsv(data, filename);
			return;
		}
		setExporting(true);
		try {
			const fullRows = await fetchData();
			downloadCsv(fullRows.length > 0 ? fullRows : data, filename);
		} finally {
			setExporting(false);
		}
	};

	return (
		<div className="appDownloadBtn" onClick={() => void handleExport()}>
			<WsIcon icon={InboxIn} />
			<p>{exporting ? "Exporting..." : label}</p>
		</div>
	);
}

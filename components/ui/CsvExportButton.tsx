import { WsIcon } from "@/ui";
import { InboxIn } from "@/ui/wsIcons";
import { downloadCsv } from "../../utils/exportData";

export interface CsvExportButtonProps<TRecord extends object> {
	data: TRecord[];
	filename: string;
	label?: string;
}

export function CsvExportButton<TRecord extends object>({
	data,
	filename,
	label = "Download CSV",
}: CsvExportButtonProps<TRecord>) {
	return (
		<div className="appDownloadBtn" onClick={() => downloadCsv(data, filename)}>
			<WsIcon icon={InboxIn} />
			<p>{label}</p>
		</div>
	);
}

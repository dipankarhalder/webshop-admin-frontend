function escapeCsvCell(value: unknown): string {
	if (value === null || value === undefined) return "";
	const str = typeof value === "object" ? JSON.stringify(value) : String(value);
	if (/[",\r\n]/.test(str)) {
		return `"${str.replace(/"/g, '""')}"`;
	}
	return str;
}

export function downloadCsv<TRecord extends object>(
	rows: TRecord[],
	filename: string
): void {
	if (typeof window === "undefined" || !Array.isArray(rows) || rows.length === 0) {
		return;
	}

	const headers = Object.keys(rows[0]);
	const lines = [
		headers.map(escapeCsvCell).join(","),
		...rows.map((row) => {
			const record = row as Record<string, unknown>;
			return headers.map((key) => escapeCsvCell(record[key])).join(",");
		}),
	];

	const csvContent = `\uFEFF${lines.join("\r\n")}`;
	const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.setAttribute("download", filename.endsWith(".csv") ? filename : `${filename}.csv`);
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	URL.revokeObjectURL(url);
}

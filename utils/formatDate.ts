function pad2(n: number): string {
	return String(n).padStart(2, "0");
}

function parseValidDate(value: string | Date | null | undefined): Date | null {
	if (!value) return null;
	const date = value instanceof Date ? value : new Date(value);
	return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: string | Date | null | undefined): string {
	const date = parseValidDate(value);
	if (!date) return "-";
	return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function formatDateTime(value: string | Date | null | undefined): string {
	const date = parseValidDate(value);
	if (!date) return "-";
	return `${formatDate(date)} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

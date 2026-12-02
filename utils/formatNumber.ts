export function formatNumber(
	value: number | string | null | undefined,
	locale = "en-US"
): string {
	const num = typeof value === "string" ? Number(value) : value;
	if (num === null || num === undefined || Number.isNaN(num)) {
		return "0";
	}
	return new Intl.NumberFormat(locale).format(num);
}

export function formatCurrency(
	value: number | string | null | undefined,
	currencyCode = "USD",
	locale = "en-US"
): string {
	const num = typeof value === "string" ? Number(value) : value;
	if (num === null || num === undefined || Number.isNaN(num)) {
		return "-";
	}
	try {
		return new Intl.NumberFormat(locale, {
			style: "currency",
			currency: currencyCode || "USD",
		}).format(num);
	} catch {
		return `${formatNumber(num, locale)} ${currencyCode}`.trim();
	}
}

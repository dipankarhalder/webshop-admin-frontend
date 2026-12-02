import { useRef, useState } from "react";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { WsIcon } from "./WsIcon";
import { ChevronDown, ChevronUp } from "./wsIcons";
import type { CountryOption, CountrySelectProps } from "@/types";

export const COUNTRY_LIST: CountryOption[] = [
	{ code: "US", name: "United States", dialCode: "+1", flag: "🇺🇸" },
	{ code: "IN", name: "India", dialCode: "+91", flag: "🇮🇳" },
	{ code: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧" },
	{ code: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦" },
	{ code: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺" },
	{ code: "DE", name: "Germany", dialCode: "+49", flag: "🇩🇪" },
	{ code: "FR", name: "France", dialCode: "+33", flag: "🇫🇷" },
	{ code: "SG", name: "Singapore", dialCode: "+65", flag: "🇸🇬" },
	{ code: "AE", name: "United Arab Emirates", dialCode: "+971", flag: "🇦🇪" },
	{ code: "JP", name: "Japan", dialCode: "+81", flag: "🇯🇵" },
	{ code: "BR", name: "Brazil", dialCode: "+55", flag: "🇧🇷" },
	{ code: "NL", name: "Netherlands", dialCode: "+31", flag: "🇳🇱" },
];

const TIMEZONE_TO_COUNTRY: Record<string, string> = {
	"Asia/Kolkata": "IN",
	"Asia/Calcutta": "IN",
	"Europe/London": "GB",
	"Europe/Belfast": "GB",
	"Europe/Berlin": "DE",
	"Europe/Busingen": "DE",
	"Europe/Paris": "FR",
	"Europe/Amsterdam": "NL",
	"Asia/Singapore": "SG",
	"Asia/Dubai": "AE",
	"Asia/Tokyo": "JP",
	"America/Toronto": "CA",
	"America/Vancouver": "CA",
	"America/Edmonton": "CA",
	"America/Winnipeg": "CA",
	"America/Halifax": "CA",
	"America/St_Johns": "CA",
	"America/Regina": "CA",
	"America/Moncton": "CA",
	"America/Sao_Paulo": "BR",
	"America/Fortaleza": "BR",
	"America/Recife": "BR",
	"America/Bahia": "BR",
	"America/Belem": "BR",
	"America/Manaus": "BR",
	"America/Cuiaba": "BR",
	"America/New_York": "US",
	"America/Chicago": "US",
	"America/Denver": "US",
	"America/Los_Angeles": "US",
	"America/Phoenix": "US",
	"America/Anchorage": "US",
	"America/Detroit": "US",
	"Pacific/Honolulu": "US",
};

function resolveCountryFromTimezone(timeZone: string): string | null {
	if (!timeZone) return null;
	if (TIMEZONE_TO_COUNTRY[timeZone]) {
		return TIMEZONE_TO_COUNTRY[timeZone];
	}
	if (timeZone.startsWith("Australia/")) return "AU";
	if (timeZone.startsWith("Canada/")) return "CA";
	if (timeZone.startsWith("Brazil/")) return "BR";
	if (timeZone.startsWith("US/")) return "US";
	return null;
}

function extractLocaleRegion(tag: string): string | null {
	if (!tag) return null;
	try {
		if (typeof Intl !== "undefined" && typeof Intl.Locale === "function") {
			const region = new Intl.Locale(tag).region;
			if (region) return region.toUpperCase();
		}
	} catch {
		// Fall through to regex extraction
	}
	const match = /[-_]([A-Za-z]{2})(?:$|[-_])/.exec(tag);
	return match ? match[1].toUpperCase() : null;
}

export function detectBrowserCountry(
	countries: CountryOption[] = COUNTRY_LIST
): CountryOption {
	if (typeof window === "undefined") {
		return countries[0];
	}

	try {
		const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
		const tzCountry = resolveCountryFromTimezone(timeZone);
		if (tzCountry) {
			const matched = countries.find((c) => c.code === tzCountry);
			if (matched) return matched;
		}
	} catch {
		// Ignore Intl errors and fall back to browser languages
	}

	const langs =
		Array.isArray(navigator.languages) && navigator.languages.length > 0
			? navigator.languages
			: [navigator.language];

	for (const lang of langs) {
		const region = extractLocaleRegion(lang);
		if (region) {
			const matched = countries.find((c) => c.code === region);
			if (matched) return matched;
		}
	}

	return countries[0];
}

export function CountrySelect({
	value,
	onChange,
	countries = COUNTRY_LIST,
}: CountrySelectProps) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const [open, setOpen] = useState(false);
	const [search, setSearch] = useState("");

	useOnClickOutside(containerRef, () => setOpen(false));

	const selected =
		countries.find((c) => c.code === value || c.name === value) || countries[0];

	const filtered = countries.filter(
		(c) =>
			c.name.toLowerCase().includes(search.toLowerCase()) ||
			c.dialCode.includes(search) ||
			c.code.toLowerCase().includes(search.toLowerCase())
	);

	return (
		<div ref={containerRef} className="wsCountrySelect">
			<button
				type="button"
				className="wsCountryTrigger"
				onClick={() => setOpen((prev) => !prev)}
				aria-expanded={open}
			>
				<span className="wsCountryTriggerLeft">
					<span className="wsCountryFlag">{selected.flag}</span>
					<span className="wsCountryName">{selected.name}</span>
					<strong className="wsCountryDialCode">{selected.dialCode}</strong>
				</span>
				<WsIcon icon={open ? ChevronUp : ChevronDown} size={16} />
			</button>

			{open && (
				<div className="wsCountryDropdown">
					<input
						type="text"
						className="wsCountrySearch"
						placeholder="Search country or code..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
					<ul className="wsCountryList">
						{filtered.map((country) => (
							<li
								key={country.code}
								onClick={() => {
									onChange(country);
									setOpen(false);
									setSearch("");
								}}
								className={`wsCountryOption ${
									country.code === selected.code ? "isSelected" : ""
								}`.trim()}
							>
								<span className="wsCountryTriggerLeft">
									<span className="wsCountryFlag">{country.flag}</span>
									<span className="wsCountryName">{country.name}</span>
								</span>
								<span className="wsCountryDialCode">{country.dialCode}</span>
							</li>
						))}
						{filtered.length === 0 && (
							<li className="wsCountryEmpty">No matching country</li>
						)}
					</ul>
				</div>
			)}
		</div>
	);
}

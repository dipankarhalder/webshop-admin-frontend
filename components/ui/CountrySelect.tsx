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

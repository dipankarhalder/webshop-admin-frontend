import { useRef, useState } from "react";
import { WsIcon } from "@/ui";
import { ChevronDown, ChevronUp } from "@/ui/wsIcons";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";

export interface DropdownOption {
	value: string;
	label: string;
}

export interface DropdownSelectProps {
	data: Array<string | DropdownOption>;
	value?: string;
	initItem?: string;
	emptyLabel?: string;
	className?: string;
	onSelect?: (option: DropdownOption) => void;
}

function normalizeOptions(data: Array<string | DropdownOption>): DropdownOption[] {
	return data.map((item) =>
		typeof item === "string" ? { value: item, label: item } : item
	);
}

export function DropdownSelect({
	data,
	value,
	initItem = "Select...",
	emptyLabel = "Empty lists.",
	className = "",
	onSelect,
}: DropdownSelectProps) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const [internalValue, setInternalValue] = useState("");
	const [openDrop, setOpenDrop] = useState(false);

	useOnClickOutside(containerRef, () => setOpenDrop(false));

	const options = normalizeOptions(data);
	const activeValue = value !== undefined ? value : internalValue;
	const selectedOption = options.find(
		(opt) => opt.value === activeValue || opt.label === activeValue
	);

	const handleSelect = (option: DropdownOption) => {
		if (value === undefined) {
			setInternalValue(option.value);
		}
		setOpenDrop(false);
		onSelect?.(option);
	};

	return (
		<div ref={containerRef} className={`currCover ${className}`.trim()}>
			<div className="currTitle">
				<div
					className="currToggleSection"
					onClick={() => setOpenDrop((prev) => !prev)}
				>
					<p>{selectedOption ? selectedOption.label : initItem}</p>
				</div>
				<span onClick={() => setOpenDrop((prev) => !prev)}>
					{openDrop ? <WsIcon icon={ChevronUp} /> : <WsIcon icon={ChevronDown} />}
				</span>
			</div>
			{openDrop && (
				<div className="currLists">
					{options.length > 0 ? (
						<ul>
							{options.map((option) => (
								<li
									key={option.value}
									onClick={() => handleSelect(option)}
									className={
										selectedOption?.value === option.value ? "currActiveItem" : ""
									}
								>
									{option.label}
								</li>
							))}
						</ul>
					) : (
						<div>{emptyLabel}</div>
					)}
				</div>
			)}
		</div>
	);
}

import type { ChangeEvent } from "react";

export interface NumericInputProps {
	label?: string;
	name?: string;
	value: string | number;
	placeholder?: string;
	allowDecimal?: boolean;
	required?: boolean;
	className?: string;
	onChangeValue: (value: string) => void;
}

export function NumericInput({
	label,
	name,
	value,
	placeholder = "0",
	allowDecimal = true,
	required = false,
	className = "",
	onChangeValue,
}: NumericInputProps) {
	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		const raw = e.target.value;
		const pattern = allowDecimal ? /^\d*\.?\d*$/ : /^\d*$/;
		if (raw === "" || pattern.test(raw)) {
			onChangeValue(raw);
		}
	};

	return (
		<div className="crudFormField">
			{label && (
				<label className="crudFormLabel">
					{label} {required ? "*" : ""}
				</label>
			)}
			<input
				name={name}
				type="text"
				inputMode={allowDecimal ? "decimal" : "numeric"}
				placeholder={placeholder}
				value={String(value)}
				onChange={handleChange}
				className={`crudFormInput ${className}`.trim()}
			/>
		</div>
	);
}

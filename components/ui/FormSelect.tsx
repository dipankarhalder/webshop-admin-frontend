import type { ChangeEvent } from "react";
import type { CrudFieldOption, CrudFieldValue } from "@/types";

export interface FormSelectProps {
	label?: string;
	name?: string;
	value: CrudFieldValue;
	options: CrudFieldOption[];
	required?: boolean;
	isBoolean?: boolean;
	placeholder?: string;
	className?: string;
	onChangeValue: (value: CrudFieldValue) => void;
}

export function FormSelect({
	label,
	name,
	value,
	options,
	required = false,
	isBoolean = false,
	placeholder,
	className = "",
	onChangeValue,
}: FormSelectProps) {
	const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
		const nextVal: CrudFieldValue = isBoolean
			? e.target.value === "true"
			: e.target.value;
		onChangeValue(nextVal);
	};

	return (
		<div className="crudFormField">
			{label && (
				<label className="crudFormLabel">
					{label} {required ? "*" : ""}
				</label>
			)}
			<select
				name={name}
				value={String(value)}
				onChange={handleChange}
				className={`crudFormInput ${className}`.trim()}
			>
				{placeholder && <option value="">{placeholder}</option>}
				{options.map((opt) => (
					<option key={String(opt.value)} value={String(opt.value)}>
						{opt.label}
					</option>
				))}
			</select>
		</div>
	);
}

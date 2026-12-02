import type { ChangeEventHandler } from "react";

export interface FormInputProps {
	label?: string;
	name?: string;
	type?: string;
	value: string | number;
	placeholder?: string;
	required?: boolean;
	className?: string;
	onChange: ChangeEventHandler<HTMLInputElement>;
}

export function FormInput({
	label,
	name,
	type = "text",
	value,
	placeholder = "",
	required = false,
	className = "",
	onChange,
}: FormInputProps) {
	return (
		<div className="crudFormField">
			{label && (
				<label className="crudFormLabel">
					{label} {required ? "*" : ""}
				</label>
			)}
			<input
				name={name}
				type={type}
				placeholder={placeholder}
				value={value}
				onChange={onChange}
				className={`crudFormInput ${className}`.trim()}
			/>
		</div>
	);
}

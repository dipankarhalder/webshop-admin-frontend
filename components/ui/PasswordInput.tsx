import type { InputHTMLAttributes } from "react";
import { WsIcon } from "@/ui";
import { Eye, EyeOff } from "@/ui/wsIcons";
import { usePasswordVisibility } from "@/hooks/usePasswordVisibility";

export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
	label?: string;
	errorMessage?: string;
	hasError?: boolean;
}

export function PasswordInput({
	label,
	errorMessage,
	hasError = false,
	className = "",
	...inputProps
}: PasswordInputProps) {
	const { visible, inputType, toggle } = usePasswordVisibility(false);

	return (
		<div className="fieldItem">
			{label && <em>{label}</em>}
			<input
				type={inputType}
				className={`${hasError ? "errorField" : ""} ${className}`.trim()}
				{...inputProps}
			/>
			<span onClick={toggle}>
				{visible ? <WsIcon icon={EyeOff} /> : <WsIcon icon={Eye} />}
			</span>
			{hasError && errorMessage && <p className="errorMsg">{errorMessage}</p>}
		</div>
	);
}

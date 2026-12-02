import { usePasswordVisibility } from "@/hooks/usePasswordVisibility";
import { WsIcon } from "./WsIcon";
import { Eye, EyeOff } from "./wsIcons";
import type { PasswordInputProps } from "@/types";

export function PasswordInput({
	label,
	errorMessage,
	hasError = false,
	className = "",
	...inputProps
}: PasswordInputProps) {
	const { visible, inputType, toggle } = usePasswordVisibility(false);

	return (
		<div className={`fieldItem ${label ? "" : "fieldItemNoLabel"}`.trim()}>
			{label && <em>{label}</em>}
			<input
				type={inputType}
				className={`${hasError ? "errorField" : ""} hasPasswordToggle ${className}`.trim()}
				{...inputProps}
			/>
			<span onClick={toggle}>
				<WsIcon icon={visible ? EyeOff : Eye} />
			</span>
			{hasError && errorMessage && <p className="errorMsg">{errorMessage}</p>}
		</div>
	);
}

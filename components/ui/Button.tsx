import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "danger" | "create" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	children: ReactNode;
}

const VARIANT_CLASS_MAP: Record<ButtonVariant, string> = {
	primary: "crudPrimaryBtn",
	secondary: "crudSecondaryBtn",
	danger: "crudPrimaryBtn",
	create: "crudCreateBtn",
	icon: "crudIconBtn",
};

export function Button({
	variant = "primary",
	type = "button",
	className = "",
	style,
	children,
	...rest
}: ButtonProps) {
	const variantClass = VARIANT_CLASS_MAP[variant];
	const mergedStyle =
		variant === "danger" ? { background: "#dc2626", ...style } : style;

	return (
		<button
			type={type}
			className={`${variantClass} ${className}`.trim()}
			style={mergedStyle}
			{...rest}
		>
			{children}
		</button>
	);
}

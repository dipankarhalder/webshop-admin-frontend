import type { WsIconProps } from "@/types";

export function WsIcon({
	icon: Icon,
	size = "1em",
	width,
	height,
	color = "currentColor",
	...rest
}: WsIconProps) {
	return (
		<Icon
			width={width ?? size}
			height={height ?? size}
			color={color}
			aria-hidden="true"
			{...rest}
		/>
	);
}

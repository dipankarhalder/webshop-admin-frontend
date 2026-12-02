import type { ComponentType, SVGProps } from "react";

export type WsIconSvgProps = SVGProps<SVGSVGElement>;
export type WsIconComponent = ComponentType<WsIconSvgProps>;

export interface WsIconProps extends WsIconSvgProps {
	icon: WsIconComponent;
	size?: number | string;
}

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

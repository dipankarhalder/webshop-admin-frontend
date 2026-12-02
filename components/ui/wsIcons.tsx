import type { WsIconSvgProps } from "./WsIcon";

const outlineProps = (props: WsIconSvgProps): WsIconSvgProps => ({
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	...props,
});

const solidProps = (props: WsIconSvgProps): WsIconSvgProps => ({
	viewBox: "0 0 20 20",
	fill: "currentColor",
	...props,
});

export const Home = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
	</svg>
);

export const Plus = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M12 4v16m8-8H4" />
	</svg>
);

export const PlusSm = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
	</svg>
);

export const PlusCircle = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
	</svg>
);

export const Eye = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
		<path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
	</svg>
);

export const EyeOff = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
	</svg>
);

export const Pencil = (props: WsIconSvgProps) => (
	<svg {...solidProps(props)}>
		<path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
	</svg>
);

export const Ban = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
	</svg>
);

export const Trash = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
	</svg>
);

export const Search = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
	</svg>
);

export const ChevronDown = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M19 9l-7 7-7-7" />
	</svg>
);

export const ChevronUp = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M5 15l7-7 7 7" />
	</svg>
);

export const ChevronLeft = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M15 19l-7-7 7-7" />
	</svg>
);

export const ChevronRight = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M9 5l7 7-7 7" />
	</svg>
);

export const Refresh = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
	</svg>
);

export const InboxIn = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
	</svg>
);

export const Cog = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
		<path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
	</svg>
);

export const UserCircle = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
	</svg>
);

export const ColorSwatch = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
	</svg>
);

export const Key = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
	</svg>
);

export const ExternalLink = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
	</svg>
);

export const ExclamationCircle = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
	</svg>
);

export const XIcon = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M6 18L18 6M6 6l12 12" />
	</svg>
);

export const XCircle = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
	</svg>
);

export const CheckCircle = (props: WsIconSvgProps) => (
	<svg {...solidProps(props)}>
		<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
	</svg>
);

export const BadgeCheck = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
	</svg>
);

export const Cube = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
	</svg>
);

export const CurrencyDollar = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
	</svg>
);

export const Duplicate = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
	</svg>
);

export const Gift = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
	</svg>
);

export const Photograph = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
	</svg>
);

export const Puzzle = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
	</svg>
);

export const SwitchHorizontal = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
	</svg>
);

export const ViewGridAdd = (props: WsIconSvgProps) => (
	<svg {...outlineProps(props)}>
		<path d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z" />
	</svg>
);

export const DotsHorizontal = (props: WsIconSvgProps) => (
	<svg {...solidProps(props)}>
		<path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
	</svg>
);

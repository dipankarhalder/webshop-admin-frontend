import type { ReactNode } from "react";

export interface StatusBadgeProps {
	label: string;
	active?: boolean;
	children?: ReactNode;
}

export function StatusBadge({ label, active = false, children }: StatusBadgeProps) {
	return (
		<div className={active ? "tableStatus active" : "tableStatus"}>
			<p>{label}</p>
			{children}
		</div>
	);
}

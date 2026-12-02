import type { StatusBadgeProps } from "@/types";

export function StatusBadge({ label, active = false, children }: StatusBadgeProps) {
	return (
		<div className={active ? "tableStatus active" : "tableStatus"}>
			<p>{label}</p>
			{children}
		</div>
	);
}

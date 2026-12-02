import type { ReactNode } from "react";

export interface PageHeadingProps {
	title: string;
	count?: number;
	showCount?: boolean;
	breadcrumb: string;
	actions?: ReactNode;
}

export function PageHeading({
	title,
	count = 0,
	showCount = true,
	breadcrumb,
	actions,
}: PageHeadingProps) {
	return (
		<div className="pageHeading">
			<div className="appPageHeadingLeft">
				<h2>
					{title} {showCount && <b>{count} items</b>}
				</h2>
				<div className="appBradecum">{breadcrumb}</div>
			</div>
			{actions && <div className="appFilterTableItem">{actions}</div>}
		</div>
	);
}

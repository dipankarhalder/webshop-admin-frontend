import Link from "next/link";
import type { PageHeadingProps } from "@/types";

export function PageHeading({
	title,
	count = 0,
	showCount = true,
	breadcrumb,
	actions,
	variant = "default",
	backHref,
	backLabel = "Back to list",
}: PageHeadingProps) {
	if (variant === "form") {
		return (
			<div className="formPageHeading">
				<h2>{title}</h2>
				{breadcrumb && <div className="appBradecum">{breadcrumb}</div>}
			</div>
		);
	}

	if (variant === "items") {
		return (
			<div className="pageItemsHeading">
				<div className="pageHeadingbrdcm">
					<h2>{title}</h2>
					{breadcrumb && <div className="appBradecum">{breadcrumb}</div>}
				</div>
				{backHref ? (
					<Link className="headerLinkApp" href={backHref}>
						{backLabel}
					</Link>
				) : (
					actions
				)}
			</div>
		);
	}

	return (
		<div className="pageHeading">
			<div className="appPageHeadingLeft">
				<h2>
					{title} {showCount && <b>{count} items</b>}
				</h2>
				{breadcrumb && <div className="appBradecum">{breadcrumb}</div>}
			</div>
			{actions && <div className="appFilterTableItem">{actions}</div>}
		</div>
	);
}

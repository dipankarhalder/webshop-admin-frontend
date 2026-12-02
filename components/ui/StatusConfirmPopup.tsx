import type { ReactNode } from "react";
import AdminPopup from "@/shared/adminPopup";
import { Button } from "./Button";

export interface StatusConfirmPopupProps {
	open: boolean;
	width?: string;
	headingPop?: string;
	message: string;
	icon?: ReactNode;
	actionLabel?: string;
	onAction?: () => void;
	onClose?: () => void;
	disableClose?: boolean;
}

export function StatusConfirmPopup({
	open,
	width = "400px",
	headingPop = "",
	message,
	icon,
	actionLabel = "OK",
	onAction,
	onClose,
	disableClose = true,
}: StatusConfirmPopupProps) {
	if (!open) return null;

	return (
		<AdminPopup
			width={width}
			headingPop={headingPop}
			closePopup={onClose}
			disableClose={disableClose}
		>
			<div className="crudModalForm" style={{ textAlign: "center", alignItems: "center" }}>
				{icon && <div style={{ fontSize: "28px", color: "#4f46e5" }}>{icon}</div>}
				<p style={{ margin: 0, fontSize: "14px", color: "#374151" }}>{message}</p>
				{onAction && (
					<div className="crudFormActions" style={{ justifyContent: "center" }}>
						<Button variant="primary" onClick={onAction}>
							{actionLabel}
						</Button>
					</div>
				)}
			</div>
		</AdminPopup>
	);
}

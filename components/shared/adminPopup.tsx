import type { CSSProperties, ReactNode } from "react";
import { WsIcon } from "@/ui";
import { XCircle } from "@/ui/wsIcons";

interface AdminPopupProps {
  width?: string;
  headingPop?: string;
  children: ReactNode;
  closePopup?: () => void;
  disableClose?: boolean;
  headingAlign?: CSSProperties["textAlign"];
}

export default function AdminPopup({
  width = "500px",
  headingPop = "Please provide popup heading...",
  children,
  closePopup,
  disableClose = false,
  headingAlign = "left",
}: AdminPopupProps) {
  return (
    <div className="adminPopupCover">
      <div className="adminPopupMainCover" style={{ width: width }}>
        {!disableClose && (
          <span className="adminPopupCloseBtn" onClick={() => closePopup?.()}>
            <WsIcon icon={XCircle} />
          </span>
        )}
        <h3 className="adminPopupHeading" style={{ textAlign: headingAlign }}>
          {headingPop}
        </h3>
        <div className="adminPopupBody">{children}</div>
      </div>
    </div>
  );
}

import { HiOutlineXCircle } from "react-icons/hi";

export default function AdminPopup({
  width = "500px",
  headingPop = "Please provide popup heading...",
  children,
  closePopup,
  disableClose,
  headingAlign = "left"
}) {
  return (
    <div className="adminPopupCover">
      <div className="adminPopupMainCover" style={{ width: width }}>
        {!disableClose && (
          <span className="adminPopupCloseBtn" onClick={() => closePopup()}>
            <HiOutlineXCircle />
          </span>
        )}
        <h3 className="adminPopupHeading" style={{ textAlign: headingAlign }}>{headingPop}</h3>
        <div className="adminPopupBody">{children}</div>
      </div>
    </div>
  );
}

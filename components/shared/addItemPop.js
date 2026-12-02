import AdminPopup from "@/shared/adminPopup";
import { HiOutlineBadgeCheck } from "react-icons/hi";

export default function AddItemPop() {
    return (
        <AdminPopup
            width={"440px"}
            headingPop={""}
            disableClose={true}
        >
            <div className="appSuccessPopupForAdd">
                <span><HiOutlineBadgeCheck /></span>
                <h2>Great!</h2>
                <p>Your data has been successfully saved.</p>
            </div>
        </AdminPopup>
    )
}

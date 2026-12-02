import AdminPopup from "@/shared/adminPopup";
import { WsIcon } from "@/ui";
import { BadgeCheck } from "@/ui/wsIcons";

export default function AddItemPop() {
    return (
        <AdminPopup
            width={"440px"}
            headingPop={""}
            disableClose={true}
        >
            <div className="appSuccessPopupForAdd">
                <span><WsIcon icon={BadgeCheck} /></span>
                <h2>Great!</h2>
                <p>Your data has been successfully saved.</p>
            </div>
        </AdminPopup>
    )
}

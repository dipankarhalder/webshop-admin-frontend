import { WsIcon } from "@/ui";
import { PlusSm } from "@/ui/wsIcons";
import { useContext } from "react";
import { AttributeAdminContext } from "@/admin/attributeAdminContext";

export default function HeaderGCategory() {
    const {
        listAttribute,
        toggleGameCategoryPopup,
        toggleOpenGameAttr
    } = useContext(AttributeAdminContext);

    return (
        <div className="pageHeading">
            <div className="appPageHeadingLeft">
                <h2>List of Game Categories <b>{listAttribute.data.total_count} items</b></h2>
                <div className="appBradecum">... / Categories / Game Categories</div>
            </div>
            <div className="appFilterTableItem">

                <span className="appDownloadBtn" onClick={() => toggleGameCategoryPopup()}>
                    <WsIcon icon={PlusSm} /> <p>Add Game Category</p>
                </span>
                <div className="appAddUserBtn" onClick={() => toggleOpenGameAttr()}>
                    <WsIcon icon={PlusSm} /> <p>Add Game Category Value</p>
                </div>
            </div>
        </div>
    )
}

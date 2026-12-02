import Link from "next/link";
import { useContext, useRef, useState } from "react";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { AttributeAdminContext } from "@/admin/attributeAdminContext";

import { WsIcon } from "@/ui";
import { DotsHorizontal, ExternalLink, Pencil } from "@/ui/wsIcons";

export default function ListGameCategory() {
    const dropRef = useRef(null);
    const { listAttribute } = useContext(AttributeAdminContext);

    const [selectId, setSelectId] = useState("");
    const selectIdFromList = (itemId) =>
        selectId === itemId ? setSelectId("") : setSelectId(itemId);

    useOnClickOutside(dropRef, () => setSelectId(""));

    return (
        <div className="appManageDataTable gGameListCover">
            <div className="appNewTableStruct">
                <div className="appTableHead">
                    <div className="appHeadCname">Name</div>
                    <div className="appHeadCvalue">External ID</div>
                </div>
            </div>
            <div className="appTableBody">
                {listAttribute.data.attributes.map((item, idx) => (
                    <div className="appTableRowItem" key={idx}>
                        <div className="appHeadCname">{item.name.en}</div>
                        <div className="appHeadCvalue">
                            {item.external_id}
                            <div
                                className="listHoverItem"
                                onClick={() => selectIdFromList(idx)}
                            >
                                <span>
                                    <WsIcon icon={DotsHorizontal} />
                                </span>
                            </div>
                            {selectId === idx && (
                                <div className="actionBtns" ref={dropRef}>
                                    <ul>
                                        <li>
                                            <WsIcon icon={Pencil} /> Edit Item
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

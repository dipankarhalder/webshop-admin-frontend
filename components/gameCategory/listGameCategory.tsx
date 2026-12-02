import Link from "next/link";
import { useContext, useRef, useState } from "react";
import { useOnClickOutside } from "@/useHooks/useOnClickOutside";
import { AttributeAdminContext } from "@/admin/attributeAdminContext";

import {
    HiDotsHorizontal,
    HiOutlineExternalLink,
    HiPencil
} from "react-icons/hi";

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
                                    <HiDotsHorizontal />
                                </span>
                            </div>
                            {selectId === idx && (
                                <div className="actionBtns" ref={dropRef}>
                                    <ul>
                                        <li>
                                            <HiPencil /> Edit Item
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

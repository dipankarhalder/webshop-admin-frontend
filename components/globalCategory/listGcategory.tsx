import Link from "next/link";
import { useContext, useRef, useState } from "react";
import { VIEWGCATEGORY } from "@/config/coreRoute";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";

import { WsIcon } from "@/ui";
import { DotsHorizontal, ExternalLink, Pencil } from "@/ui/wsIcons";

export default function ListGcategory({ openMorePopup }) {
    const dropRef = useRef(null);
    const { listGcat } = useContext(GlobalCategoryContext);

    const [selectId, setSelectId] = useState("");
    const selectIdFromList = (itemId) =>
        selectId === itemId ? setSelectId("") : setSelectId(itemId);

    useOnClickOutside(dropRef, () => setSelectId(""));

    return (
        <div className="appManageDataTable gCategoryListCover">
            <div className="appNewTableStruct">
                <div className="appTableHead">
                    <div className="appHeadCname">Category Name</div>
                    <div className="appHeadCvalue">Values</div>
                </div>
                <div className="appTableBody">
                    {listGcat.data.map((item, idx) => (
                        <div className="appTableRowItem" key={idx}>
                            <Link href={`${VIEWGCATEGORY}/${item.category_id}`} className="appHeadCname">
                                {item.category_name}
                            </Link>
                            <div className="appHeadCvalue">
                                {item.values.length > 5 ? (
                                    <div className="moreDataItem">
                                        <ul>
                                            {item.values.slice(0, 5).map(itm =>
                                                (<li key={itm.id}>{itm.value}</li>)
                                            )}
                                        </ul>
                                        <span onClick={() => openMorePopup(item)}>+{item.values.length - 5} more</span>
                                    </div>
                                ) : (
                                    <div className="moreDataItem">
                                        <ul>
                                            {item.values.map(itm => (
                                                <li key={itm.id}>{itm.value}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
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
                                                <Link href={`${VIEWGCATEGORY}/${item.category_id}`}>
                                                    <WsIcon icon={ExternalLink} /> View Item
                                                </Link>
                                            </li>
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
        </div>
    )
}

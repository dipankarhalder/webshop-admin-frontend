import { useState, useContext, useRef, useEffect } from 'react';
import { WsIcon } from "@/ui";
import { Trash, PlusCircle } from "@/ui/wsIcons";
import { AttributeAdminContext } from "@/admin/attributeAdminContext";

export default function FormSharedAttribute({ getAttrItems, getAttrValues }) {
    const fetchRef = useRef(false);
    const {
        isLoadAttribute,
        listAttribute,
        isLoadSingle,
        singleAttr,
        getAllAttribute,
        getSignleAttrItem,
    } = useContext(AttributeAdminContext);
    const newMainStruct = (dataItem) => {
        const newArr = [];
        (listAttribute?.data?.attributes || []).map(item => {
            dataItem.filter(itm => item.external_id === itm.external_id &&
                newArr.push({
                    external_id: itm.external_id,
                    name: { "en-US": item?.name?.en || item?.attribute_name || "" }
                })
            );
        });
        getAttrItems(newArr);
    }
    const subValueStruct = (dataItems) => {
        const subArr = [];
        (singleAttr?.data?.values || []).map(item => {
            dataItems.filter(itm => item.external_id === itm.external_id &&
                subArr.push({
                    external_id: itm.external_id,
                    value: { "en-US": item?.value?.en || item?.value || "" }
                })
            )
        });
        getAttrValues(subArr);
    }

    const [mainAttrArr, setMainAttrArr] = useState([{ external_id: "", }]);
    const mainAttrHandleChange = (i, e) => {
        let changeWithMainAttr = [...mainAttrArr];
        changeWithMainAttr[i][e.target.name] = getSignleAttrItem(e.target.value);
        changeWithMainAttr[i][e.target.name] = e.target.value;
        setMainAttrArr(changeWithMainAttr);
        newMainStruct(changeWithMainAttr);
    };

    const [valueArr, setValueArr] = useState([{ external_id: "", value: { en: "" } }]);
    const attrHandleChange = (i, e) => {
        let changeWithNewAttr = [...valueArr];
        changeWithNewAttr[i][e.target.name] = e.target.value;
        setValueArr(changeWithNewAttr);
        subValueStruct(changeWithNewAttr)
    };
    const removeAttrCurrency = i => {
        let removeItemFromList = [...valueArr];
        removeItemFromList.splice(i, 1);
        setValueArr(removeItemFromList);
    };
    const addNewAttrFields = () => {
        setValueArr([...valueArr, { external_id: "", value: { en: "" } },]);
    };

    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        getAllAttribute();
    }, []);

    return (
        <div className="formRowDivider">
            <div className="fromHeading">
                <h4>Item Attributes</h4>
            </div>
            <div className="formBody">
                {/* {isLoadAttribute && listAttribute.data.attributes.length !== mainAttrArr.length && (
                    <span onClick={() => addNewMainAttrFields()}>Main Attr Add</span>
                )} */}
                {mainAttrArr && mainAttrArr.map((elm, idx) => (
                    <div className="sectionFormAttr" key={idx}>
                        {isLoadAttribute && (
                            <label>
                                <span>Attribute</span>
                                <select
                                    name="external_id"
                                    value={elm.external_id}
                                    onChange={e => mainAttrHandleChange(idx, e)}
                                >
                                    <option value="">Not selected</option>
                                    {(listAttribute?.data?.attributes || (Array.isArray(listAttribute?.data) ? listAttribute.data : [])).map((item, idx) => (
                                        <option key={idx}>{item.external_id}</option>
                                    ))}
                                </select>
                                {(listAttribute?.data?.attributes || (Array.isArray(listAttribute?.data) ? listAttribute.data : [])).map((item, idx) =>
                                    (item.external_id === elm.external_id) && (
                                        <div className="appAttrNameDetails" key={idx}>{item?.name?.en || item?.attribute_name || ""}</div>
                                    )
                                )}
                            </label>
                        )}
                        {isLoadSingle && (
                            <div className="appAttrItemSelectItem">
                                <p>Values</p>
                                <div className="appListAttr">
                                    <span className="appAddAttrItem" onClick={() => addNewAttrFields()}>
                                        <WsIcon icon={PlusCircle} />
                                    </span>
                                    {valueArr.map((element, index) => (
                                        <div className="appAttrItem" key={index}>
                                            <select
                                                name="external_id"
                                                value={element.external_id}
                                                onChange={e => attrHandleChange(index, e)}
                                            >
                                                <option value="">Not selected</option>
                                                {(singleAttr?.data?.values || []).map((single, idx) => (
                                                    <option key={idx}>{single.external_id}</option>
                                                ))}
                                            </select>
                                            {(singleAttr?.data?.values || []).map((single, idx) => single.external_id === element.external_id && (
                                                <input
                                                    key={idx}
                                                    type="text"
                                                    name="restvalue"
                                                    value={single?.value?.en ?? single?.value ?? ""}
                                                    onChange={e => attrHandleChange(index, e)}
                                                />
                                            ))}

                                            {index ? (
                                                <span className="appRemoveAttrItem" onClick={() => removeAttrCurrency(index)}>
                                                    <WsIcon icon={Trash} />
                                                </span>
                                            ) : ""}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

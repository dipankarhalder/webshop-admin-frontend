import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { WsIcon } from "@/ui";
import { Trash, PlusCircle } from "@/ui/wsIcons";
import { useActiveGame } from "@/hooks/useActiveGame";
import { get_all_attribute_items, get_single_attribute } from "@/actions/attribute";

interface AttributeApiItem {
    external_id: string;
    attribute_name?: string;
    name?: { en?: string };
    values?: Array<{ external_id: string; value?: string | { en?: string } }>;
}

export default function FormSharedAttribute({ getAttrItems, getAttrValues }) {
    const { gameId } = useActiveGame();
    const [selectedAttrId, setSelectedAttrId] = useState("");
    const [mainAttrArr, setMainAttrArr] = useState([{ external_id: "" }]);
    const [valueArr, setValueArr] = useState([{ external_id: "", value: { en: "" } }]);

    const { data: attributesList = [], isSuccess: isLoadAttribute } = useQuery<AttributeApiItem[]>({
        queryKey: ["attributes", "dropdown", gameId || ""],
        enabled: Boolean(gameId),
        staleTime: 60 * 1000,
        queryFn: async () => {
            const res = await get_all_attribute_items({
                game_xsolla_id: gameId || undefined,
                limit: 100,
            });
            if (res?.status !== 200) return [];
            const payload = res.data?.data;
            if (Array.isArray(payload)) return payload;
            if (Array.isArray(payload?.attributes)) return payload.attributes;
            return [];
        },
    });

    const { data: singleAttrData, isSuccess: isLoadSingle } = useQuery<{
        values?: Array<{
            value_external_id?: string;
            external_id?: string;
            value?: string | { en?: string };
        }>;
    } | null>({
        queryKey: ["attributes", "detail", gameId || "", selectedAttrId],
        enabled: Boolean(gameId && selectedAttrId),
        staleTime: 60 * 1000,
        queryFn: async () => {
            const res = await get_single_attribute({
                game_xsolla_id: gameId,
                attribute_external_id: selectedAttrId,
            });
            if (res?.status !== 200) return null;
            return res.data?.data || null;
        },
    });

    const newMainStruct = (dataItem: Array<{ external_id: string }>) => {
        const newArr = [];
        attributesList.forEach((item) => {
            dataItem.forEach((itm) => {
                if (item.external_id === itm.external_id) {
                    newArr.push({
                        external_id: itm.external_id,
                        name: { "en-US": item?.name?.en || item?.attribute_name || "" },
                    });
                }
            });
        });
        getAttrItems(newArr);
    };

    const subValueStruct = (dataItems: Array<{ external_id: string }>) => {
        const subArr = [];
        (singleAttrData?.values || []).forEach((item) => {
            const itemExtId = item.value_external_id || item.external_id || "";
            dataItems.forEach((itm) => {
                if (itemExtId && itemExtId === itm.external_id) {
                    subArr.push({
                        external_id: itm.external_id,
                        value: {
                            "en-US":
                                typeof item.value === "object"
                                    ? item.value?.en || ""
                                    : item.value || "",
                        },
                    });
                }
            });
        });
        getAttrValues(subArr);
    };

    const mainAttrHandleChange = (i: number, e: React.ChangeEvent<HTMLSelectElement>) => {
        const nextVal = e.target.value;
        const changeWithMainAttr = [...mainAttrArr];
        changeWithMainAttr[i] = { ...changeWithMainAttr[i], [e.target.name]: nextVal };
        setMainAttrArr(changeWithMainAttr);
        setSelectedAttrId(nextVal);
        newMainStruct(changeWithMainAttr);
    };

    const attrHandleChange = (i: number, e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        const changeWithNewAttr = [...valueArr];
        changeWithNewAttr[i] = { ...changeWithNewAttr[i], [e.target.name]: e.target.value };
        setValueArr(changeWithNewAttr);
        subValueStruct(changeWithNewAttr);
    };
    const removeAttrCurrency = (i: number) => {
        const removeItemFromList = [...valueArr];
        removeItemFromList.splice(i, 1);
        setValueArr(removeItemFromList);
        subValueStruct(removeItemFromList);
    };
    const addNewAttrFields = () => {
        setValueArr([...valueArr, { external_id: "", value: { en: "" } }]);
    };

    return (
        <div className="formRowDivider">
            <div className="fromHeading">
                <h4>Item Attributes</h4>
            </div>
            <div className="formBody">
                {mainAttrArr && mainAttrArr.map((elm, idx) => (
                    <div className="sectionFormAttr" key={idx}>
                        {isLoadAttribute && (
                            <label>
                                <span>Attribute</span>
                                <select
                                    name="external_id"
                                    value={elm.external_id}
                                    onChange={(e) => mainAttrHandleChange(idx, e)}
                                >
                                    <option value="">Not selected</option>
                                    {attributesList.map((item, optIdx) => (
                                        <option key={optIdx}>{item.external_id}</option>
                                    ))}
                                </select>
                                {attributesList.map((item, optIdx) =>
                                    item.external_id === elm.external_id && (
                                        <div className="appAttrNameDetails" key={optIdx}>
                                            {item?.name?.en || item?.attribute_name || ""}
                                        </div>
                                    )
                                )}
                            </label>
                        )}
                        {isLoadSingle && singleAttrData && (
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
                                                onChange={(e) => attrHandleChange(index, e)}
                                            >
                                                <option value="">Not selected</option>
                                                {(singleAttrData?.values || []).map((single, valIdx) => {
                                                    const valId = single.value_external_id || single.external_id || "";
                                                    return <option key={valIdx} value={valId}>{valId}</option>;
                                                })}
                                            </select>
                                            {(singleAttrData?.values || []).map((single, valIdx) => {
                                                const valId = single.value_external_id || single.external_id || "";
                                                return valId === element.external_id && (
                                                    <input
                                                        key={valIdx}
                                                        type="text"
                                                        name="restvalue"
                                                        value={
                                                            typeof single.value === "object"
                                                                ? single.value?.en ?? ""
                                                                : single.value ?? ""
                                                        }
                                                        onChange={(e) => attrHandleChange(index, e)}
                                                    />
                                                );
                                            })}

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
    );
}

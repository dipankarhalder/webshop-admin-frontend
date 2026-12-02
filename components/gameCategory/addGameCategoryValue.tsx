import { useEffect, useContext, useRef, useState } from "react";
import { AttributeAdminContext } from "@/admin/attributeAdminContext";
import AdminPopup from "@/shared/adminPopup";
import { WsIcon } from "@/ui";
import { Trash, PlusCircle, Refresh } from "@/ui/wsIcons";

export default function AddGameCategoryValue() {
    const fetchRef = useRef(false);
    const {
        btnValue,
        getAllAttributeItems,
        toggleOpenGameAttr,
        itemAttrValue,
        loadAttrVal,
        addAttrValues,
    } = useContext(AttributeAdminContext);

    const [selAttrValue, setSelAttrValue] = useState("");
    const handleAttrChange = (e) => setSelAttrValue(e.target.value);

    const [attrValue, setAttrValue] = useState([{
        external_id: "",
        value: ""
    }]);
    const addNewRow = () => {
        setAttrValue([...attrValue, {
            external_id: "",
            value: ""
        }]);
    };
    const removeRow = i => {
        let removeItem = [...attrValue];
        removeItem.splice(i, 1);
        setAttrValue(removeItem);
    };
    const handleChangeField = (i, e) => {
        let changeItem = [...attrValue];
        changeItem[i][e.target.name] = e.target.value;
        setAttrValue(changeItem);
    };

    const handleSubmit = () => {
        const ext_id = itemAttrValue.filter(item => item.attribute_id === parseInt(selAttrValue) && item.external_id);
        const payload = {
            attribute_id: parseInt(selAttrValue),
            attribute_external_id: ext_id[0].external_id,
            values: attrValue && attrValue.map(item => {
                return {
                    external_id: item.external_id,
                    value: parseInt(item.value)
                }
            }),
        }
        addAttrValues(payload);
    }

    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        getAllAttributeItems();
    }, []);

    return (
        <AdminPopup
            headingPop={"Add Global Category Value"}
            closePopup={toggleOpenGameAttr}
            disableClose={false}
        >
            <div className="appShowValueInCategory">
                <div className="appRowSelect">
                    {loadAttrVal && (
                        <div className="fieldItem">
                            <span>Attribute</span>
                            <select
                                name="attribute"
                                value={selAttrValue}
                                onChange={e => handleAttrChange(e)}
                            >
                                <option>Select Attribute</option>
                                {itemAttrValue.map(item => (
                                    <option key={item.attribute_id} value={item.attribute_id}>
                                        {item.attribute_name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}
                </div>
                <div className="appRowValue">
                    <span>Values</span>
                    <div className="addValuesItem">
                        <span className="appAddCatItem" onClick={() => addNewRow()}>
                            <WsIcon icon={PlusCircle} />
                        </span>
                        <div className="wrapperItemAttrInpoup">
                            {attrValue.map((element, index) => (
                                <div className="appGameCategory" key={index}>
                                    <input
                                        type="text"
                                        name="external_id"
                                        value={element.external_id}
                                        onChange={e => handleChangeField(index, e)}
                                    />
                                    <input
                                        type="text"
                                        name="value"
                                        value={element.value}
                                        onChange={e => handleChangeField(index, e)}
                                    />
                                    {index ? (
                                        <span className="appRemoveAttr" onClick={() => removeRow(index)}>
                                            <WsIcon icon={Trash} />
                                        </span>
                                    ) : ""}
                                </div>
                            ))}
                        </div>
                    </div>
                    {btnValue ? (
                        <div className="waitBtn">
                            <WsIcon icon={Refresh} /> Please wait...
                        </div>
                    ) : (
                        <span onClick={() => handleSubmit()} className="authBtn">Save</span>
                    )}
                </div>
            </div>
        </AdminPopup>
    )
}

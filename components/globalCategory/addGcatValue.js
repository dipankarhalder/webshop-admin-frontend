import { useContext, useEffect, useRef, useState } from "react";
import AdminPopup from "@/shared/adminPopup";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import { HiOutlineTrash, HiOutlinePlusCircle, HiOutlineRefresh } from "react-icons/hi";

export default function AddGcatValue() {
    const fetchRef = useRef(false);
    const {
        catLoad,
        isBtnAdded,
        categoryItems,
        getOnlyCategoriesItems,
        setCategoriesValue,
        toggleOpenCatValue,
    } = useContext(GlobalCategoryContext);

    const [selCategoryValue, setSelCategoryValue] = useState("");
    const handleCategoryChange = (e) => setSelCategoryValue(e.target.value);

    const [catValueItems, setCatValueItems] = useState([{ valItm: "" }]);
    const addNewRow = () => {
        setCatValueItems([...catValueItems, { valItm: "" }]);
    };
    const rowHandleChange = (i, e) => {
        let catRowItem = [...catValueItems];
        catRowItem[i][e.target.name] = e.target.value;
        setCatValueItems(catRowItem);
    };
    const removeRow = i => {
        let removeItemList = [...catValueItems];
        removeItemList.splice(i, 1);
        setCatValueItems(removeItemList);
    };

    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        getOnlyCategoriesItems();
    }, []);

    const finalSaveItem = () => {
        const payload = {
            category_id: selCategoryValue,
            values: catValueItems.map(item => item.valItm)
        }
        setCategoriesValue(payload);
    }

    return (
        <AdminPopup
            headingPop={"Add Global Category Value"}
            closePopup={toggleOpenCatValue}
            disableClose={false}
        >
            <div className="appShowValueInCategory">
                <div className="appRowSelect">
                    {catLoad && (
                        <div className="fieldItem">
                            <span>Category</span>
                            <select
                                name="categories"
                                value={selCategoryValue}
                                onChange={e => handleCategoryChange(e)}
                            >
                                <option>Select Category</option>
                                {categoryItems.map(item => (
                                    <option key={item.category_id} value={item.category_id}>
                                        {item.category_name}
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
                            <HiOutlinePlusCircle />
                        </span>
                        {catValueItems.map((element, index) => (
                            <div className="appCatItem" key={index}>
                                <input
                                    type="text"
                                    name="valItm"
                                    value={element.valItm}
                                    onChange={e => rowHandleChange(index, e)}
                                />
                                {index ? (
                                    <span className="appRemoveCatItem" onClick={() => removeRow(index)}>
                                        <HiOutlineTrash />
                                    </span>
                                ) : ""}
                            </div>
                        ))}
                    </div>
                </div>
                {isBtnAdded ? (
                    <div className="waitBtn">
                        <HiOutlineRefresh /> Please wait...
                    </div>
                ) : (
                    <span className="authBtn" onClick={() => finalSaveItem()}>
                        Save
                    </span>
                )}
            </div>
        </AdminPopup>
    )
}

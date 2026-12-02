import { useContext, useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AdminPopup from "@/shared/adminPopup";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import { HiOutlineTrash, HiOutlinePlusCircle, HiOutlineRefresh } from "react-icons/hi";

export default function AddGcatValue() {
    const fetchRef = useRef(false);
    const queryClient = useQueryClient();
    const {
        catLoad,
        isBtnAdded,
        categoryItems,
        getOnlyCategoriesItems,
        setCategoriesValue,
        toggleOpenCatValue,
    } = useContext(GlobalCategoryContext);

    const [selCategoryValue, setSelCategoryValue] = useState("");
    const [formError, setFormError] = useState("");
    const handleCategoryChange = (e) => {
        setSelCategoryValue(e.target.value);
        setFormError("");
    };

    const [catValueItems, setCatValueItems] = useState([{ valItm: "" }]);
    const addNewRow = () => {
        setCatValueItems([...catValueItems, { valItm: "" }]);
    };
    const rowHandleChange = (i, e) => {
        let catRowItem = [...catValueItems];
        catRowItem[i][e.target.name] = e.target.value;
        setCatValueItems(catRowItem);
        setFormError("");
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

    const finalSaveItem = async () => {
        if (!selCategoryValue) {
            setFormError("Please select a category.");
            return;
        }
        const values = catValueItems.map((item) => item.valItm.trim()).filter(Boolean);
        if (values.length === 0) {
            setFormError("Please enter at least one category value.");
            return;
        }
        const payload = {
            category_id: selCategoryValue,
            values,
        };
        await setCategoriesValue(payload);
        queryClient.invalidateQueries({ queryKey: ["attributes"] });
    };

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
                                <option value="">Select Category</option>
                                {(categoryItems || []).map(item => (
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
                {formError && <p className="errorMsg" style={{ marginBottom: "10px" }}>{formError}</p>}
                {isBtnAdded ? (
                    <div className="waitBtn">
                        <HiOutlineRefresh /> Please wait...
                    </div>
                ) : (
                    <button type="button" className="authBtn" onClick={() => finalSaveItem()}>
                        Save
                    </button>
                )}
            </div>
        </AdminPopup>
    );
}

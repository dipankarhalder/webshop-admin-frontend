import { useContext, useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AdminPopup from "@/shared/adminPopup";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import { useDynamicFieldArray } from "@/hooks/useDynamicFieldArray";
import { WsIcon } from "@/ui";
import { Trash, PlusCircle, Refresh } from "@/ui/wsIcons";

interface CategoryValueRow {
    valItm: string;
}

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
    const {
        items: catValueItems,
        addRow,
        removeRow,
        updateRowField,
    } = useDynamicFieldArray<CategoryValueRow>([{ valItm: "" }]);

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelCategoryValue(e.target.value);
        setFormError("");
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
                                onChange={handleCategoryChange}
                            >
                                <option value="">Select Category</option>
                                {(categoryItems || []).map((item: { category_id: string; category_name: string }) => (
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
                        <span className="appAddCatItem" onClick={() => addRow({ valItm: "" })}>
                            <WsIcon icon={PlusCircle} />
                        </span>
                        {catValueItems.map((element, index) => (
                            <div className="appCatItem" key={index}>
                                <input
                                    type="text"
                                    name="valItm"
                                    value={element.valItm}
                                    onChange={(e) => {
                                        updateRowField(index, "valItm", e.target.value);
                                        setFormError("");
                                    }}
                                />
                                {index ? (
                                    <span className="appRemoveCatItem" onClick={() => removeRow(index)}>
                                        <WsIcon icon={Trash} />
                                    </span>
                                ) : ""}
                            </div>
                        ))}
                    </div>
                </div>
                {formError && <p className="errorMsg" style={{ marginBottom: "10px" }}>{formError}</p>}
                {isBtnAdded ? (
                    <div className="waitBtn">
                        <WsIcon icon={Refresh} /> Please wait...
                    </div>
                ) : (
                    <button type="button" className="authBtn" onClick={finalSaveItem}>
                        Save
                    </button>
                )}
            </div>
        </AdminPopup>
    );
}

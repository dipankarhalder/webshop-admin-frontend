import { useContext } from "react";
import { HiPlusSm } from "react-icons/hi";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";

export default function HeadingGcategory({ listCount }) {
    const {
        listGcat,
        toggleOpenCategory,
        toggleOpenCatValue,
    } = useContext(GlobalCategoryContext);

    const count =
        typeof listCount === "number"
            ? listCount
            : Array.isArray(listGcat?.data)
            ? listGcat.data.length
            : 0;

    return (
        <div className="pageHeading">
            <div className="appPageHeadingLeft">
                <h2>
                    List of Global Categories <b>{count} items</b>
                </h2>
                <div className="appBradecum">... / Categories / Global Categories</div>
            </div>
            <div className="appFilterTableItem">
                <div className="appDownloadBtn" onClick={() => toggleOpenCategory()}>
                    <HiPlusSm /> <p>Add Category</p>
                </div>
                <div className="appAddUserBtn" onClick={() => toggleOpenCatValue()}>
                    <HiPlusSm /> <p>Add Category Value</p>
                </div>
            </div>
        </div>
    );
}

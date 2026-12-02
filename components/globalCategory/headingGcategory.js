import { useContext } from "react";
import { HiPlusSm } from "react-icons/hi";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";

export default function HeadingGcategory() {
    const {
        listGcat,
        toggleOpenCategory,
        toggleOpenCatValue,
    } = useContext(GlobalCategoryContext);

    return (
        <div className="pageHeading">
            <div className="appPageHeadingLeft">
                <h2>
                    List of Global Categories <b>{listGcat.data.length} items</b>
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
    )
}


import AdminCheckBox from "@/shared/adminCheckBox";

export default function FormStoreStatus({ isAvalStore, setIsAvalStore }) {
    return (
        <div className="formRowDivider" style={{ padding: "10px 40px" }}>
            <div className="formBody">
                <div className="sectionFormItems">
                    <div className="priceSectionItems">
                        <div className="appPaidOptionInItems">
                            <div className="appActualPrice">
                                <div className="appCheckSection" onClick={setIsAvalStore}>
                                    <AdminCheckBox
                                        checkContent="Show item in store"
                                        checkStatus={isAvalStore}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

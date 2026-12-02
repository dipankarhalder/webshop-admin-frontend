import { useState, useContext } from "react";
import AdminPopup from "@/shared/adminPopup";
import { replaceString } from "@/config/coreFunc";
import { AttributeAdminContext } from "@/admin/attributeAdminContext";
import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";

export default function AddGameCategory() {
    const {
        addNewAttribute,
        isValueOpen,
        btnState,
        toggleGameCategoryPopup
    } = useContext(AttributeAdminContext);

    const [initValue, setInitValue] = useState({
        external_id: '',
        attribute_name: '',
    });

    const onChangeHandle = (event) => {
        event.preventDefault();
        setInitValue({
            ...initValue,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const payload = {
            external_id: initValue.external_id,
            attribute_name: initValue.attribute_name,
        };
        addNewAttribute(payload)
    };

    return (
        <AdminPopup
            headingPop={"Add Game Category"}
            closePopup={toggleGameCategoryPopup}
            disableClose={false}
        >
            <div className="appFormCategoryWrapper">
                <form onSubmit={handleSubmit}>
                    <div className="fieldItem">
                        <span>External ID</span>
                        <input
                            type="text"
                            name="external_id"
                            value={replaceString(initValue.external_id)}
                            onChange={onChangeHandle}
                        />
                    </div>
                    <div className="fieldItem">
                        <span>Attribute Name</span>
                        <input
                            type="text"
                            name="attribute_name"
                            value={initValue.attribute_name}
                            onChange={onChangeHandle}
                        />
                    </div>
                    {btnState ? (
                        <div className="waitBtn">
                            <WsIcon icon={Refresh} /> Please wait...
                        </div>
                    ) : (
                        <button type="submit" className="authBtn">Save Info</button>
                    )}
                </form>
            </div>
        </AdminPopup >
    )
}

import { useState, createContext } from "react";
import { useToast } from '@/useHooks/useToast';
import { getGameId } from "@/config/coreFunc";
import { AddMesgNewAttribute } from "@/config/allMessages";
import {
    get_all_attribute_items,
    get_single_attribute,
    get_attributes_items,
    add_attributes,
    add_attr_value
} from "@/actions/attribute";

export const AttributeAdminContext = createContext<Record<string, any>>({});
export const AttributeAdminProvider = (props) => {
    const idGame = getGameId();
    const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

    const [openGameCategory, setOpenGameCategory] = useState(false);
    const toggleGameCategoryPopup = () => setOpenGameCategory(!openGameCategory);

    const [openGameAttr, setOpenGameAttr] = useState(false);
    const toggleOpenGameAttr = () => setOpenGameAttr(!openGameAttr);

    // Attribute list
    const [isLoadAttribute, setIsLoadAttribute] = useState(false);
    const [listAttribute, setListAttribute] = useState(null);
    const getAllAttribute = () => {
        get_all_attribute_items({
            game_xsolla_id: idGame.value
        }).then((res) => {
            if (res.status === 200) {
                setListAttribute(res.data);
                setIsLoadAttribute(true);
            }
        });
    };

    // Get Attr single item
    const [singleAttr, setSingleAttr] = useState(null);
    const [isLoadSingle, setIsLoadSingle] = useState(false);
    const getSignleAttrItem = (payload) => {
        get_single_attribute({
            attribute_external_id: payload,
            game_xsolla_id: idGame.value
        }).then((res) => {
            if (res.status === 200) {
                setSingleAttr(res.data);
                setIsLoadSingle(true);
            }
        });
    }

    const [storeResInfo, setStoreResInfo] = useState("");
    const [btnState, setBtnState] = useState(false);
    const [isValueOpen, setIsValueOpen] = useState(false);
    const addNewAttribute = (payload) => {
        setBtnState(true);
        add_attributes({
            ...payload,
            game_xsolla_id: idGame.value
        }).then((res) => {
            if (res.status === 200) {
                getAllAttribute();
                openToast();
                setStoreResInfo(res.data.data[0]);
                setOpenGameCategory(false);
                isToastMessage(AddMesgNewAttribute);
                setBtnState(false);
                setIsValueOpen(true);
            }
        });
    }

    const [itemAttrValue, setItemAttrValue] = useState(null);
    const [loadAttrVal, setLoadAttrVal] = useState(false);
    const getAllAttributeItems = () => {
        get_attributes_items({
            game_xsolla_id: idGame.value
        }).then(res => {
            setItemAttrValue(res.data.data);
            setLoadAttrVal(true);
        });
    }

    const [btnValue, setBtnValue] = useState(false);
    const addAttrValues = (payload) => {
        setBtnValue(true);
        add_attr_value({
            ...payload,
            game_xsolla_id: idGame.value
        }).then(res => {
            if (res.status === 200) {
                getAllAttribute();
                openToast();
                isToastMessage('Attribute values has been added successfully.');
                setBtnValue(false);
                setOpenGameAttr(false);
            }
        })
    }

    return (
        <AttributeAdminContext.Provider
            value={{
                listAttribute,
                isLoadAttribute,
                singleAttr,
                isLoadSingle,
                openGameCategory,
                btnState,
                isValueOpen,
                btnValue,
                openGameAttr,
                itemAttrValue,
                loadAttrVal,
                getAllAttribute,
                getSignleAttrItem,
                toggleGameCategoryPopup,
                getAllAttributeItems,
                addNewAttribute,
                addAttrValues,
                toggleOpenGameAttr,
            }}
            {...props}
        />
    );
};

import { useState, createContext } from "react";
import { useToast } from '@/useHooks/useToast';
import {
    get_all_global_category,
    view_global_category,
    add_global_category,
    get_only_category,
    set_value_in_category
} from "@/actions/globalCategory";

export const GlobalCategoryContext = createContext<Record<string, any>>({});
export const GlobalCategoryProvider = (props) => {
    const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

    const [openAddCategory, setOpenAddCategory] = useState(false);
    const toggleOpenCategory = () => setOpenAddCategory(!openAddCategory);

    const [openGcatValue, setOpenGcatValue] = useState(false);
    const toggleOpenCatValue = () => setOpenGcatValue(!openGcatValue);

    // Global category list
    const [isLoadGcat, setIsLoadGcat] = useState(false);
    const [listGcat, setListGcat] = useState(null);
    const getAllGlobalCategories = () => {
        get_all_global_category().then((res) => {
            if (res.status === 200) {
                setListGcat(res.data);
                setIsLoadGcat(true);
            }
        });
    };

    // Detail global category
    const [isLoadGcatView, setIsLoadGcatView] = useState(false);
    const [listGcatView, setListGcatView] = useState(null);
    const getViewGlobalCategories = (categoryId) => {
        view_global_category(categoryId).then((res) => {
            if (res.status === 200) {
                setListGcatView(res.data);
                setIsLoadGcatView(true);
            }
        });
    };

    const [categoryItems, setCategoryItems] = useState(null);
    const [catLoad, setCatLoad] = useState(false);
    const getOnlyCategoriesItems = () => {
        get_only_category().then(res => {
            if (res.status === 200) {
                setCategoryItems(res.data.data);
                setCatLoad(true);
            }
        })
    }

    // Add global category
    const [isAdded, setIsAdded] = useState(false);
    const setGlobalCategory = (payload) => {
        setIsAdded(true);
        add_global_category(payload).then((res) => {
            if (res.status === 200) {
                getAllGlobalCategories();
                openToast();
                isToastMessage('Category successfully added.');
                setIsAdded(false);
                setOpenAddCategory(false);
            }
        })
    }

    const [isBtnAdded, setIsBtnAdded] = useState(false);
    const setCategoriesValue = (payload) => {
        setIsBtnAdded(true);
        set_value_in_category(payload).then(res => {
            if (res.status === 200) {
                getAllGlobalCategories();
                openToast();
                isToastMessage('Category values successfully added.');
                setIsBtnAdded(false);
                setOpenGcatValue(false);
            }
        });
    }

    return (
        <GlobalCategoryContext.Provider
            value={{
                toastMessage,
                toastOpen,
                isLoadGcat,
                listGcat,
                isAdded,
                openAddCategory,
                isLoadGcatView,
                listGcatView,
                openGcatValue,
                catLoad,
                categoryItems,
                isBtnAdded,
                closeToast,
                toggleOpenCategory,
                toggleOpenCatValue,
                getAllGlobalCategories,
                setGlobalCategory,
                getViewGlobalCategories,
                getOnlyCategoriesItems,
                setCategoriesValue
            }}
            {...props}
        />
    );
};

import * as yup from "yup";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { HiOutlineRefresh } from "react-icons/hi";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import AdminPopup from "@/shared/adminPopup";

const schema = yup.object().shape({
    category_name: yup
        .string()
        .required("Please enter email address"),
});

export default function AddGcategory() {
    const {
        isAdded,
        setGlobalCategory,
        toggleOpenCategory,
    } = useContext(GlobalCategoryContext);

    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = (data) => {
        const payload = {
            category_name: data.category_name
        };
        setGlobalCategory(payload);
    };

    return (
        <AdminPopup
            headingPop={"Add Global Category"}
            closePopup={toggleOpenCategory}
            disableClose={false}
        >
            <div className="appFormCategoryWrapper">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="fieldItem">
                        <span>Category Name</span>
                        <input
                            type="text"
                            {...register("category_name")}
                            className={
                                errors.category_name?.type === "required" ? "errorField" : ""
                            }
                        />
                        {errors.category_name?.type === "required" && (
                            <p className="errorMsg">{errors.category_name?.message}</p>
                        )}
                    </div>
                    {isAdded ? (
                        <div className="waitBtn">
                            <HiOutlineRefresh /> Please wait...
                        </div>
                    ) : (
                        <button type="submit" onClick={reset} className="authBtn">
                            Save
                        </button>
                    )}
                </form>
            </div>
        </AdminPopup>
    )
}

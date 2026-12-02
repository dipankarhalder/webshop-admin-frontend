import * as yup from "yup";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQueryClient } from "@tanstack/react-query";
import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";
import { GlobalCategoryContext } from "@/admin/globalcatAdminContext";
import AdminPopup from "@/shared/adminPopup";

const schema = yup.object().shape({
    category_name: yup
        .string()
        .trim()
        .required("Please enter category name"),
});

export default function AddGcategory() {
    const queryClient = useQueryClient();
    const {
        isAdded,
        setGlobalCategory,
        toggleOpenCategory,
    } = useContext(GlobalCategoryContext);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = async (data) => {
        const payload = {
            category_name: data.category_name.trim(),
        };
        await setGlobalCategory(payload);
        queryClient.invalidateQueries({ queryKey: ["attributes"] });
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
                                errors.category_name ? "errorField" : ""
                            }
                        />
                        {errors.category_name && (
                            <p className="errorMsg">{String(errors.category_name?.message || "")}</p>
                        )}
                    </div>
                    {isAdded ? (
                        <div className="waitBtn">
                            <WsIcon icon={Refresh} /> Please wait...
                        </div>
                    ) : (
                        <button type="submit" className="authBtn">
                            Save
                        </button>
                    )}
                </form>
            </div>
        </AdminPopup>
    );
}

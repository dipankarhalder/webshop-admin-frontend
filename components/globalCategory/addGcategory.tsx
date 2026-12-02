import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";
import { add_global_category } from "@/actions/globalCategory";
import AdminPopup from "@/shared/adminPopup";

const schema = yup.object().shape({
	category_name: yup.string().trim().required("Please enter category name"),
});

export default function AddGcategory({
	onClose,
	onSuccess,
}: {
	onClose: () => void;
	onSuccess: (message: string) => void;
}) {
	const queryClient = useQueryClient();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});

	const mutation = useMutation({
		mutationFn: async (payload: { category_name: string }) => {
			const res = await add_global_category(payload);
			if (!res || res.status >= 400) {
				throw new Error(res?.data?.message || "Failed to add category.");
			}
			return res;
		},
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: ["attributes"] });
			onSuccess("Category successfully added.");
			onClose();
		},
	});

	const onSubmit = (data: { category_name: string }) => {
		mutation.mutate({ category_name: data.category_name.trim() });
	};

	return (
		<AdminPopup
			headingPop={"Add Global Category"}
			closePopup={onClose}
			disableClose={mutation.isPending}
		>
			<div className="appFormCategoryWrapper">
				<form onSubmit={handleSubmit(onSubmit)}>
					<div className="fieldItem">
						<span>Category Name</span>
						<input
							type="text"
							{...register("category_name")}
							className={errors.category_name ? "errorField" : ""}
						/>
						{errors.category_name && (
							<p className="errorMsg">{String(errors.category_name?.message || "")}</p>
						)}
					</div>
					{mutation.isError && (
						<p className="errorMsg" style={{ marginBottom: "10px" }}>
							{mutation.error instanceof Error
								? mutation.error.message
								: "Failed to add category."}
						</p>
					)}
					{mutation.isPending ? (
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

import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";
import { useActiveGame } from "@/hooks/useActiveGame";
import { ensureGameId } from "@/config/coreFunc";
import { add_global_category } from "@/actions/globalCategory";
import AdminPopup from "@/shared/adminPopup";

const schema = yup.object().shape({
	external_id: yup.string().trim().required("Please enter external ID"),
	attribute_name: yup.string().trim().required("Please enter category name"),
});

export default function AddGcategory({
	onClose,
	onSuccess,
}: {
	onClose: () => void;
	onSuccess: (message: string) => void;
}) {
	const queryClient = useQueryClient();
	const { gameId } = useActiveGame();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});

	const mutation = useMutation({
		mutationFn: async (payload: { external_id: string; attribute_name: string }) => {
			const targetGameId = gameId || (await ensureGameId());
			if (!targetGameId) {
				throw new Error("No game selected. Please select a game first.");
			}
			const res = await add_global_category({
				game_xsolla_id: targetGameId,
				external_id: payload.external_id,
				attribute_name: payload.attribute_name,
			});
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

	const onSubmit = (data: { external_id: string; attribute_name: string }) => {
		mutation.mutate({
			external_id: data.external_id.trim(),
			attribute_name: data.attribute_name.trim(),
		});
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
						<span>External ID</span>
						<input
							type="text"
							placeholder="e.g. rarity"
							{...register("external_id")}
							className={errors.external_id ? "errorField" : ""}
						/>
						{errors.external_id && (
							<p className="errorMsg">{String(errors.external_id?.message || "")}</p>
						)}
					</div>
					<div className="fieldItem">
						<span>Category Name</span>
						<input
							type="text"
							placeholder="e.g. Rarity"
							{...register("attribute_name")}
							className={errors.attribute_name ? "errorField" : ""}
						/>
						{errors.attribute_name && (
							<p className="errorMsg">{String(errors.attribute_name?.message || "")}</p>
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

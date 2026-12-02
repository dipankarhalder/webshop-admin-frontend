import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AdminPopup from "@/shared/adminPopup";
import { get_only_category, set_value_in_category } from "@/actions/globalCategory";
import { useDynamicFieldArray } from "@/hooks/useDynamicFieldArray";
import { WsIcon } from "@/ui";
import { Trash, PlusCircle, Refresh } from "@/ui/wsIcons";
import type { CategoryValueRow } from "@/types";

export default function AddGcatValue({
	onClose,
	onSuccess,
}: {
	onClose: () => void;
	onSuccess: (message: string) => void;
}) {
	const queryClient = useQueryClient();
	const [selCategoryValue, setSelCategoryValue] = useState("");
	const [formError, setFormError] = useState("");
	const {
		items: catValueItems,
		addRow,
		removeRow,
		updateRowField,
	} = useDynamicFieldArray<CategoryValueRow>([{ valItm: "" }]);

	const { data: categoryItems = [], isSuccess: catLoad } = useQuery<
		Array<{ category_id: string; category_name: string }>
	>({
		queryKey: ["attributes", "only-categories"],
		staleTime: 60 * 1000,
		queryFn: async () => {
			const res = await get_only_category();
			if (res?.status !== 200) return [];
			return res.data?.data || [];
		},
	});

	const mutation = useMutation({
		mutationFn: async (payload: { category_id: string; values: string[] }) => {
			const res = await set_value_in_category(payload);
			if (!res || res.status >= 400) {
				throw new Error(res?.data?.message || "Failed to add category values.");
			}
			return res;
		},
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: ["attributes"] });
			onSuccess("Category values successfully added.");
			onClose();
		},
		onError: (err) => {
			setFormError(
				err instanceof Error ? err.message : "Failed to add category values."
			);
		},
	});

	const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setSelCategoryValue(e.target.value);
		setFormError("");
	};

	const finalSaveItem = () => {
		if (!selCategoryValue) {
			setFormError("Please select a category.");
			return;
		}
		const values = catValueItems.map((item) => item.valItm.trim()).filter(Boolean);
		if (values.length === 0) {
			setFormError("Please enter at least one category value.");
			return;
		}
		mutation.mutate({ category_id: selCategoryValue, values });
	};

	return (
		<AdminPopup
			headingPop={"Add Global Category Value"}
			closePopup={onClose}
			disableClose={mutation.isPending}
		>
			<div className="appShowValueInCategory">
				<div className="appRowSelect">
					{catLoad && (
						<div className="fieldItem">
							<span>Category</span>
							<select
								name="categories"
								value={selCategoryValue}
								onChange={handleCategoryChange}
							>
								<option value="">Select Category</option>
								{categoryItems.map((item) => (
									<option key={item.category_id} value={item.category_id}>
										{item.category_name}
									</option>
								))}
							</select>
						</div>
					)}
				</div>
				<div className="appRowValue">
					<span>Values</span>
					<div className="addValuesItem">
						<span className="appAddCatItem" onClick={() => addRow({ valItm: "" })}>
							<WsIcon icon={PlusCircle} />
						</span>
						{catValueItems.map((element, index) => (
							<div className="appCatItem" key={index}>
								<input
									type="text"
									name="valItm"
									value={element.valItm}
									onChange={(e) => {
										updateRowField(index, "valItm", e.target.value);
										setFormError("");
									}}
								/>
								{index ? (
									<span className="appRemoveCatItem" onClick={() => removeRow(index)}>
										<WsIcon icon={Trash} />
									</span>
								) : (
									""
								)}
							</div>
						))}
					</div>
				</div>
				{formError && (
					<p className="errorMsg" style={{ marginBottom: "10px" }}>
						{formError}
					</p>
				)}
				{mutation.isPending ? (
					<div className="waitBtn">
						<WsIcon icon={Refresh} /> Please wait...
					</div>
				) : (
					<button type="button" className="authBtn" onClick={finalSaveItem}>
						Save
					</button>
				)}
			</div>
		</AdminPopup>
	);
}

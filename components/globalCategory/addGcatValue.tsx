import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AdminPopup from "@/shared/adminPopup";
import { get_only_category, set_value_in_category } from "@/actions/globalCategory";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useDynamicFieldArray } from "@/hooks/useDynamicFieldArray";
import { WsIcon } from "@/ui";
import { Trash, PlusCircle, Refresh } from "@/ui/wsIcons";
import type { AttributeRecord, CategoryValueRow } from "@/types";

export default function AddGcatValue({
	onClose,
	onSuccess,
}: {
	onClose: () => void;
	onSuccess: (message: string) => void;
}) {
	const queryClient = useQueryClient();
	const { gameId } = useActiveGame();
	const [selCategoryValue, setSelCategoryValue] = useState("");
	const [formError, setFormError] = useState("");
	const {
		items: catValueItems,
		addRow,
		removeRow,
		updateRowField,
	} = useDynamicFieldArray<CategoryValueRow>([{ external_id: "", value: "" }]);

	const { data: categoryItems = [], isSuccess: catLoad } = useQuery<AttributeRecord[]>({
		queryKey: ["attributes", "only-categories", gameId || ""],
		enabled: Boolean(gameId),
		staleTime: 60 * 1000,
		queryFn: async () => {
			const res = await get_only_category({ game_xsolla_id: gameId || undefined });
			if (res?.status !== 200) return [];
			return res.data?.data || [];
		},
	});

	const mutation = useMutation({
		mutationFn: async (payload: {
			attribute_external_id: string;
			values: Array<{ external_id: string; value: string }>;
		}) => {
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
		const values = catValueItems
			.map((item) => ({
				external_id: item.external_id.trim(),
				value: item.value.trim(),
			}))
			.filter((item) => item.external_id && item.value);
		if (values.length === 0) {
			setFormError("Please enter both external ID and value for at least one entry.");
			return;
		}
		mutation.mutate({ attribute_external_id: selCategoryValue, values });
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
									<option key={item.external_id} value={item.external_id}>
										{item.attribute_name} ({item.external_id})
									</option>
								))}
							</select>
						</div>
					)}
				</div>
				<div className="appRowValue">
					<span>Values</span>
					<div className="addValuesItem">
						<span
							className="appAddCatItem"
							onClick={() => addRow({ external_id: "", value: "" })}
						>
							<WsIcon icon={PlusCircle} />
						</span>
						{catValueItems.map((element, index) => (
							<div
								className="appCatItem"
								key={index}
								style={{ display: "flex", gap: "8px", alignItems: "center" }}
							>
								<input
									type="text"
									placeholder="Value ID (e.g. rare)"
									value={element.external_id}
									onChange={(e) => {
										updateRowField(index, "external_id", e.target.value);
										setFormError("");
									}}
									style={{ width: "44%" }}
								/>
								<input
									type="text"
									placeholder="Display value (e.g. Rare)"
									value={element.value}
									onChange={(e) => {
										updateRowField(index, "value", e.target.value);
										setFormError("");
									}}
									style={{ width: "44%" }}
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

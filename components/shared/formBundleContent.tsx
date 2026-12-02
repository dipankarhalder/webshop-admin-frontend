import { useEffect } from "react";
import { useDynamicFieldArray } from "@/hooks/useDynamicFieldArray";
import { WsIcon } from "@/ui";
import { PlusCircle, Trash } from "@/ui/wsIcons";
import type { BundleContentRow, FormBundleContentProps } from "@/types";

export default function FormBundleContent({ onChangeContent }: FormBundleContentProps) {
	const { items, addRow, removeRow, updateRowField } =
		useDynamicFieldArray<BundleContentRow>([{ sku: "", quantity: "1" }]);

	useEffect(() => {
		const validItems = items
			.filter((item) => item.sku.trim() !== "")
			.map((item) => ({
				sku: item.sku.trim(),
				quantity: Math.max(1, Number(item.quantity || 1)),
			}));
		onChangeContent(validItems);
	}, [items, onChangeContent]);

	return (
		<div className="formRowDivider">
			<div className="fromHeading">
				<h4>Bundle Content</h4>
			</div>
			<div className="formBody">
				<div className="appPaidOptionInItems">
					<p>Specify the virtual item SKUs and quantities included in this bundle.</p>
					<div className="appListCurrency">
						<span
							className="appAddCurrencyItem"
							onClick={() => addRow({ sku: "", quantity: "1" })}
						>
							<WsIcon icon={PlusCircle} />
						</span>
						{items.map((element, index) => (
							<div className="appCurrencyItem" key={index}>
								<input
									type="text"
									name="sku"
									placeholder="Item SKU (e.g. sword_01)"
									value={element.sku}
									onChange={(e) => updateRowField(index, "sku", e.target.value)}
								/>
								<input
									type="number"
									name="quantity"
									min={1}
									placeholder="Qty"
									value={element.quantity}
									onChange={(e) => updateRowField(index, "quantity", e.target.value)}
								/>
								{index > 0 && (
									<span
										className="appRemoveCurrencyItem"
										onClick={() => removeRow(index)}
									>
										<WsIcon icon={Trash} />
									</span>
								)}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

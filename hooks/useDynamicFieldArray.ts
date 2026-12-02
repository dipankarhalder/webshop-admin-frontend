import { useCallback, useState } from "react";
import type { UseDynamicFieldArrayResult } from "@/types";

export function useDynamicFieldArray<TItem extends object>(
	initialItems: TItem[]
): UseDynamicFieldArrayResult<TItem> {
	const [items, setItems] = useState<TItem[]>(initialItems);

	const addRow = useCallback((emptyItem: TItem) => {
		setItems((prev) => [...prev, emptyItem]);
	}, []);

	const removeRow = useCallback((index: number) => {
		setItems((prev) => prev.filter((_, idx) => idx !== index));
	}, []);

	const updateRowField = useCallback(
		<K extends keyof TItem>(index: number, field: K, value: TItem[K]) => {
			setItems((prev) =>
				prev.map((row, idx) => (idx === index ? { ...row, [field]: value } : row))
			);
		},
		[]
	);

	const resetRows = useCallback((nextInitial: TItem[]) => {
		setItems(nextInitial);
	}, []);

	return {
		items,
		setItems,
		addRow,
		removeRow,
		updateRowField,
		resetRows,
	};
}

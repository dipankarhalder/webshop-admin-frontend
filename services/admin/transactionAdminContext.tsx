import { useState, createContext } from "react";
import { useToast } from "@/useHooks/useToast";
import {
	get_all_transactions,
	update_transaction_status,
} from "@/actions/transaction";

export const TransactionCategoryContext = createContext<Record<string, any>>({});
export const TransactionCategoryProvider = (props) => {
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();
	const [isLoadTransactions, setIsLoadTransactions] = useState(false);
	const [transactionList, setTransactionList] = useState([]);

	const getAllTransactionsList = (params = {}) => {
		get_all_transactions(params).then((res) => {
			if (res?.status === 200) {
				setTransactionList(res.data?.data || []);
				setIsLoadTransactions(true);
			}
		});
	};

	const handleUpdateTransactionStatus = (payload) => {
		update_transaction_status(payload).then((res) => {
			if (res?.status === 200) {
				openToast();
				isToastMessage(res.data?.message || "Transaction updated.");
				getAllTransactionsList();
			} else {
				openToast();
				isToastMessage(res?.data?.message || "Failed to update transaction.");
			}
		});
	};

	return (
		<TransactionCategoryContext.Provider
			value={{
				toastMessage,
				toastOpen,
				closeToast,
				isLoadTransactions,
				transactionList,
				getAllTransactionsList,
				handleUpdateTransactionStatus,
			}}
			{...props}
		/>
	);
};

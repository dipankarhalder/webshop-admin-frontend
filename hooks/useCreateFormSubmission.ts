import { useCallback, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { openPopupSuccess } from "@/config/coreFunc";
import { useToast } from "@/hooks/useToast";
import type { ApiActionResponse, CrudFormValues } from "@/types";

interface UseCreateFormSubmissionOptions<TPayload> {
	mutationFn: (payload: TPayload) => Promise<ApiActionResponse<CrudFormValues> | undefined>;
	invalidateKeys?: Array<Array<string | number>>;
	redirectTo: string;
	fallbackError?: string;
}

export function useCreateFormSubmission<TPayload>({
	mutationFn,
	invalidateKeys,
	redirectTo,
	fallbackError = "Failed to save record.",
}: UseCreateFormSubmissionOptions<TPayload>) {
	const queryClient = useQueryClient();
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();
	const [warningMsg, setWarningMsg] = useState(false);
	const [successPopup, setSuccessPopup] = useState(false);

	const toggleWarningMsg = useCallback(() => {
		setWarningMsg((prev) => !prev);
	}, []);

	const mutation = useMutation({
		mutationFn: async (payload: TPayload) => {
			const res = await mutationFn(payload);
			if (!res || res.status >= 400) {
				throw new Error(res?.data?.message || fallbackError);
			}
			return res;
		},
		onSuccess: () => {
			setWarningMsg(false);
			if (invalidateKeys) {
				for (const key of invalidateKeys) {
					void queryClient.invalidateQueries({ queryKey: key });
				}
			}
			openPopupSuccess(setSuccessPopup, redirectTo);
		},
		onError: (err) => {
			setWarningMsg(false);
			openToast();
			isToastMessage(err instanceof Error ? err.message : fallbackError);
		},
	});

	const submitPayload = useCallback(
		(payload: TPayload) => {
			mutation.mutate(payload);
		},
		[mutation]
	);

	return {
		toastMessage,
		toastOpen,
		closeToast,
		warningMsg,
		toggleWarningMsg,
		successPopup,
		loadBtn: mutation.isPending,
		submitPayload,
	};
}

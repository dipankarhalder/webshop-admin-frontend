import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import { getAdminLayout } from "@/layout/adminLayout";
import { Toast } from "@/shared/toast";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useToast } from "@/hooks/useToast";
import { change_password } from "@/actions/profile";
import { WsIcon, PasswordInput, PageHeading } from "@/ui";
import { Refresh } from "@/ui/wsIcons";
import type { NextPageWithLayout } from "@/types";

const schema = yup.object().shape({
	password: yup
		.string()
		.required("Please enter new password")
		.min(4, "Password length should be at least 4 characters")
		.max(20, "Password cannot exceed more than 20 characters"),

	confirm_password: yup
		.string()
		.required("Please enter confirm password")
		.oneOf(
			[yup.ref("password")],
			"Confirm Passwords does not match with new password"
		),
});

const ChangePassword: NextPageWithLayout = () => {
	useAuthGuard();
	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

	const {
		reset,
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});

	const mutation = useMutation({
		mutationFn: async (payload: { password: string; confirm_password: string }) => {
			const res = await change_password(payload);
			if (!res || res.status >= 400) {
				throw new Error(
					res?.data?.message || "Oops, Something went wrong. Please try again."
				);
			}
			return res;
		},
		onSuccess: () => {
			reset();
			openToast();
			isToastMessage("Password has been changed succesfully.");
		},
		onError: (err) => {
			openToast();
			isToastMessage(
				err instanceof Error
					? err.message
					: "Oops, Something went wrong. Please try again."
			);
		},
	});

	const onSubmit = (data: { password: string; confirm_password: string }) => {
		mutation.mutate({
			password: data.password,
			confirm_password: data.confirm_password,
		});
	};

	return (
		<>
			<div className="appFormCoverMain">
				<PageHeading
					variant="form"
					title="Change User Password"
					breadcrumb="... / Change Password"
				/>
				<div className="appFormSectionCover">
					<form onSubmit={handleSubmit(onSubmit)}>
						<PasswordInput
							label="New Password"
							{...register("password")}
							hasError={Boolean(
								errors.password?.type === "required" ||
								errors.password?.type === "min" ||
								errors.password?.type === "max"
							)}
							errorMessage={String(errors.password?.message || "")}
						/>
						<PasswordInput
							label="Confirm Password"
							{...register("confirm_password")}
							hasError={Boolean(
								errors.confirm_password?.type === "required" ||
								errors.confirm_password?.type === "oneOf"
							)}
							errorMessage={String(errors.confirm_password?.message || "")}
						/>
						{mutation.isPending ? (
							<div className="pleaseWaitBtnChange">
								<WsIcon icon={Refresh} /> Please wait...
							</div>
						) : (
							<button type="submit" className="authBtn">
								Change Password
							</button>
						)}
					</form>
				</div>
			</div>
			{toastOpen && (
				<Toast
					toastMessage={toastMessage}
					closeToast={closeToast}
					typeMessage={mutation.isError ? "error" : "success"}
				/>
			)}
		</>
	);
};

ChangePassword.getLayout = getAdminLayout({
	title: "Change Password",
	description: "Change Password",
});

export default ChangePassword;

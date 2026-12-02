import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useContext } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import AdminLayout from "@/layout/adminLayout";
import { Toast } from "@/shared/toast";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { WsIcon, PasswordInput } from "@/ui";
import { Refresh } from "@/ui/wsIcons";
import { ProfileAdminContext } from "@/admin/profileAdminContext";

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

export default function ChangePassword() {
	useAuthGuard();
	const {
		isUpdatePassword,
		setNewPassword,
		toastMessage,
		toastOpen,
		closeToast,
	} = useContext(ProfileAdminContext);

	const {
		reset,
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});

	const onSubmit = (data) => {
		const payload = {
			password: data.password,
			confirm_password: data.confirm_password,
		};
		setNewPassword(payload);
	};

	return (
		<AdminLayout
			layoutProps={{
				title: "Change Password",
				description: "Change Password",
			}}
		>
			<div className="appFormCoverMain">
				<div className="formPageHeading">
					<h2>Change User Password</h2>
					<div className="appBradecum">... / Change Password</div>
				</div>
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
						{isUpdatePassword ? (
							<div className="pleaseWaitBtnChange">
								<WsIcon icon={Refresh} /> Please wait...
							</div>
						) : (
							<button
								type="submit"
								onClick={reset}
								className="authBtn"
							>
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
					typeMessage="success"
				/>
			)}
		</AdminLayout>
	);
}

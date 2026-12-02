import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useState, useContext, useEffect, useRef } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import AdminLayout from "@/layout/adminLayout";
import { Toast } from "@/shared/toast";
import { redirectToLogin } from "@/config/coreFunc";
import { HiEye, HiEyeOff, HiOutlineRefresh } from "react-icons/hi";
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
	const fetchRef = useRef(false);
	const {
		isUpdatePassword,
		setNewPassword,
		toastMessage,
		toastOpen,
		closeToast,
	} = useContext(ProfileAdminContext);

	const [passwordShown, setPasswordShown] = useState(false);
	const togglePasswordVisiblity = () => setPasswordShown(!passwordShown);

	const [passwordConfirmShown, setPasswordConfirmShown] = useState(false);
	const togglePasswordConfirmVisiblity = () =>
		setPasswordConfirmShown(!passwordConfirmShown);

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

	useEffect(() => {
		if (fetchRef.current) return;
		fetchRef.current = true;
		redirectToLogin();
	}, []);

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
						<div className="fieldItem">
							<em>New Password</em>
							<input
								type={passwordShown ? "text" : "password"}
								{...register("password")}
								className={
									errors.password?.type === "required" ||
									errors.password?.type === "min" ||
									errors.password?.type === "max"
										? "errorField"
										: ""
								}
							/>
							<span onClick={() => togglePasswordVisiblity()}>
								{passwordShown ? <HiEyeOff /> : <HiEye />}
							</span>
							{(errors.password?.type === "required" ||
								errors.password?.type === "min" ||
								errors.password?.type === "max") && (
								<p className="errorMsg">
									{String(errors.password?.message || "")}
								</p>
							)}
						</div>
						<div className="fieldItem">
							<em>Confirm Password</em>
							<input
								type={
									passwordConfirmShown ? "text" : "password"
								}
								{...register("confirm_password")}
								className={
									errors.confirm_password?.type ===
										"required" ||
									errors.confirm_password?.type === "oneOf"
										? "errorField"
										: ""
								}
							/>
							<span
								onClick={() => togglePasswordConfirmVisiblity()}
							>
								{passwordConfirmShown ? (
									<HiEyeOff />
								) : (
									<HiEye />
								)}
							</span>
							{(errors.confirm_password?.type === "required" ||
								errors.confirm_password?.type === "oneOf") && (
								<p className="errorMsg">
									{String(errors.confirm_password?.message || "")}
								</p>
							)}
						</div>
						{isUpdatePassword ? (
							<div className="pleaseWaitBtnChange">
								<HiOutlineRefresh /> Please wait...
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

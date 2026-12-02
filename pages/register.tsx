import * as yup from "yup";
import Link from "next/link";
import Image from "next/image";
import Router from "next/router";
import { useForm } from "react-hook-form";
import { useContext, useEffect, useRef, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { ADMIN, ADMINLOGIN } from "@/config/coreRoute";
import { auth_bootstrap_status } from "@/actions/auth";
import { getAccessToken } from "../services/tokenStore";
import { refreshMemoryAccessToken } from "../services/coreConfig";
import { Toast } from "@/shared/toast";
import AdminLoading from "@/shared/adminLoading";
import { AuthAdminContext } from "@/admin/authAdminContext";
import {
	COUNTRY_LIST,
	CountrySelect,
	PageHeading,
	PasswordInput,
	WsIcon,
	detectBrowserCountry,
} from "@/ui";
import { Refresh } from "@/ui/wsIcons";
import mainLogo from "@/images/logo.png";
import AuthLayout from "@/layout/authLayout";
import AdminLayout from "@/layout/adminLayout";
import type { CountryOption, RegisterFormValues } from "@/types";

const schema = yup.object().shape({
	first_name: yup.string().trim().required("Please enter first name"),
	last_name: yup.string().trim().required("Please enter last name"),
	email: yup
		.string()
		.email("Please enter valid email address")
		.required("Please enter email address"),
	password: yup
		.string()
		.required("Please enter password")
		.min(6, "Password length should be at least 6 characters")
		.max(64, "Password cannot exceed more than 64 characters"),
	phone: yup
		.string()
		.trim()
		.matches(/^[0-9]{5,15}$/, "Please enter a valid phone number (5-15 digits)")
		.required("Please enter phone number"),
});

export default function Register() {
	const { isRegistering, handle_signup, toastMessage, toastOpen, closeToast } =
		useContext(AuthAdminContext);
	const [selectedCountry, setSelectedCountry] = useState<CountryOption>(COUNTRY_LIST[0]);
	const userSelectedCountryRef = useRef(false);
	const [checkingAccess, setCheckingAccess] = useState(true);
	const [isInternalAdminMode, setIsInternalAdminMode] = useState(false);
	const [createdMessage, setCreatedMessage] = useState("");
	const [inputsUnlocked, setInputsUnlocked] = useState(false);

	useEffect(() => {
		if (userSelectedCountryRef.current) return;
		setSelectedCountry(detectBrowserCountry(COUNTRY_LIST));
	}, []);

	useEffect(() => {
		let cancelled = false;
		const verifyAccess = async () => {
			const res = await auth_bootstrap_status();
			if (cancelled) return;
			const hasAdmin = Boolean(res?.data?.data?.hasAdmin);
			if (!hasAdmin) {
				setIsInternalAdminMode(false);
				setCheckingAccess(false);
				return;
			}
			let token = getAccessToken();
			if (!token) {
				token = (await refreshMemoryAccessToken()) || "";
			}
			if (cancelled) return;
			if (!token) {
				Router.replace(ADMINLOGIN);
				return;
			}
			setIsInternalAdminMode(true);
			setCheckingAccess(false);
		};
		void verifyAccess();
		return () => {
			cancelled = true;
		};
	}, []);

	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm<RegisterFormValues>({
		resolver: yupResolver(schema),
		defaultValues: {
			first_name: "",
			last_name: "",
			email: "",
			password: "",
			phone: "",
		},
	});

	const onSubmit = async (data: RegisterFormValues) => {
		setCreatedMessage("");
		const ok = await handle_signup(
			{
				first_name: data.first_name.trim(),
				last_name: data.last_name.trim(),
				admin_email: data.email.trim(),
				admin_password: data.password,
				country: selectedCountry.name,
				country_code: selectedCountry.dialCode,
				phone: data.phone.trim(),
			},
			undefined,
			isInternalAdminMode
		);
		if (ok && isInternalAdminMode) {
			reset();
			setCreatedMessage("Internal admin user created successfully.");
		}
	};

	if (checkingAccess) {
		return <AdminLoading />;
	}

	const formFields = (
		<form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
			<div className="nameFieldsGrid">
				<div className="fieldItem">
					<input
						{...register("first_name")}
						placeholder="First Name"
						autoComplete="off"
						className={errors.first_name ? "errorField" : ""}
					/>
					{errors.first_name && (
						<p className="errorMsg">{String(errors.first_name?.message || "")}</p>
					)}
				</div>
				<div className="fieldItem">
					<input
						{...register("last_name")}
						placeholder="Last Name"
						autoComplete="off"
						className={errors.last_name ? "errorField" : ""}
					/>
					{errors.last_name && (
						<p className="errorMsg">{String(errors.last_name?.message || "")}</p>
					)}
				</div>
			</div>

			<div className="fieldItem">
				<input
					{...register("email")}
					type="email"
					placeholder="Enter email"
					autoComplete="off"
					readOnly={!inputsUnlocked}
					onFocus={() => setInputsUnlocked(true)}
					onMouseDown={() => setInputsUnlocked(true)}
					className={errors.email ? "errorField" : ""}
				/>
				{errors.email && (
					<p className="errorMsg">{String(errors.email?.message || "")}</p>
				)}
			</div>

			<PasswordInput
				{...register("password")}
				placeholder="Password (min 6 chars)"
				autoComplete="new-password"
				readOnly={!inputsUnlocked}
				onFocus={() => setInputsUnlocked(true)}
				onMouseDown={() => setInputsUnlocked(true)}
				hasError={Boolean(errors.password)}
				errorMessage={String(errors.password?.message || "")}
			/>

			<div className="fieldItem">
				<CountrySelect
					value={selectedCountry.code}
					onChange={(country) => {
						userSelectedCountryRef.current = true;
						setSelectedCountry(country);
					}}
				/>
			</div>

			<div className="fieldItem">
				<div className="phoneInputRow">
					<div className="phoneDialCodeBox">
						<span>{selectedCountry.flag}</span>
						<span>{selectedCountry.dialCode}</span>
					</div>
					<input
						{...register("phone")}
						type="tel"
						placeholder="Phone Number"
						className={errors.phone ? "errorField" : ""}
					/>
				</div>
				{errors.phone && (
					<p className="errorMsg">{String(errors.phone?.message || "")}</p>
				)}
			</div>

			{createdMessage && <p className="registerSuccessMsg">{createdMessage}</p>}

			{isRegistering ? (
				<div className="pleaseWaitBtn">
					<WsIcon icon={Refresh} /> Please wait...
				</div>
			) : (
				<button type="submit" className="authBtn">
					{isInternalAdminMode ? "Create Internal Admin" : "Register"}
				</button>
			)}
		</form>
	);

	if (isInternalAdminMode) {
		return (
			<AdminLayout
				layoutProps={{
					title: "Create Internal Admin",
					description: "Create Internal Admin",
				}}
			>
				<div className="appFormCoverMain">
					<PageHeading
						variant="form"
						title="Create Internal Admin"
						breadcrumb="... / Admin / Create Internal Admin"
					/>
					<div className="appFormSectionCover appFormSectionCoverWide">
						{formFields}
					</div>
				</div>
				{toastOpen && (
					<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="error" />
				)}
			</AdminLayout>
		);
	}

	return (
		<AuthLayout
			layoutProps={{
				title: "Admin Register",
				description: "Register Admin Account",
			}}
		>
			<div className="authPageCover">
				<div className="authCenter authCenterRegister">
					<div className="logo">
						<Link href={ADMIN}>
							<Image
								src={mainLogo}
								width={168}
								height={64}
								alt={"WebShopDev"}
								priority={true}
							/>
						</Link>
					</div>
					<h2>Register Admin</h2>
					<div className="authCoverInsight">{formFields}</div>
				</div>
			</div>
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="error" />
			)}
		</AuthLayout>
	);
}

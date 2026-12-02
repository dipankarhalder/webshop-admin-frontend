import * as yup from "yup";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useState, useContext } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { HiEye, HiEyeOff, HiOutlineRefresh } from "react-icons/hi";
import { ADMIN } from "@/config/coreRoute";
import { Toast } from '@/shared/toast';
import { AuthAdminContext } from "@/admin/authAdminContext";
import mainLogo from "@/images/logo.png";
import AuthLayout from "@/layout/authLayout";

const schema = yup.object().shape({
    email: yup
        .string()
        .email("Please enter valid email address")
        .required("Please enter email address"),
    password: yup
        .string()
        .required("Please enter password")
        .min(4, "Password length should be at least 4 characters")
        .max(20, "Password cannot exceed more than 20 characters"),
});

export default function Login() {
    const { isLogin, handle_signin, toastMessage, toastOpen, closeToast } = useContext(AuthAdminContext);
    const [passwordShown, setPasswordShown] = useState(false);
    const togglePasswordVisiblity = () => setPasswordShown(!passwordShown);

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
            admin_email: data.email,
            admin_password: data.password,
        };
        handle_signin(payload);
    };

    return (
        <AuthLayout
            layoutProps={{
                title: "Admin Login",
                description: "Admin Login",
            }}
        >
            <div className="authPageCover">
                <div className="authCenter">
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
                    <h2>Admin</h2>
                    <div className="authCoverInsight">
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="fieldItem">
                                <input
                                    {...register("email")}
                                    placeholder="Enter email"
                                    className={
                                        errors.email?.type === "required" ? "errorField" : ""
                                    }
                                />
                                {(errors.email?.type === "required" ||
                                    errors.email?.type === "email") && (
                                        <p className="errorMsg">{String(errors.email?.message || "")}</p>
                                    )}
                            </div>
                            <div className="fieldItem">
                                <input
                                    type={passwordShown ? "text" : "password"}
                                    {...register("password")}
                                    placeholder="Password"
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
                                        <p className="errorMsg">{String(errors.password?.message || "")}</p>
                                    )}
                            </div>
                            {isLogin ? (
                                <div className="pleaseWaitBtn">
                                    <HiOutlineRefresh /> Please wait...
                                </div>
                            ) : (
                                <button type="submit" onClick={reset} className="authBtn">
                                    Sign In
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            </div>
            {toastOpen && (
                <Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="error" />
            )}
        </AuthLayout>
    );
}

import { useState, createContext } from "react";
import { useToast } from '@/useHooks/useToast';
import { change_password } from "@/actions/profile";

export const ProfileAdminContext = createContext<Record<string, any>>({});
export const ProfileAdminProvider = (props) => {
    const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();

    // Change password
    const [isUpdatePassword, setIsUpdatePassword] = useState(false);
    const setNewPassword = (payload) => {
        setIsUpdatePassword(true);
        change_password(payload).then((res) => {
            if (res.status === 200) {
                setIsUpdatePassword(false);
                openToast();
                isToastMessage("Password has been changed succesfully.");
            } else {
                openToast();
                isToastMessage('Oops, Something went wrong. Please try again.');
                setIsUpdatePassword(false);
            }
        });
    };

    return (
        <ProfileAdminContext.Provider
            value={{
                isUpdatePassword,
                toastMessage,
                toastOpen,
                closeToast,
                setNewPassword
            }}
            {...props}
        />
    );
};

import { axiosmaininst } from "../coreConfig";
import { changeUserPassword } from "../endPoints";

// change password
export async function change_password(payload) {
    try {
        const res = await axiosmaininst.post(changeUserPassword, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

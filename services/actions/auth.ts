import { axiosloginst, axiosmaininst } from "../coreConfig";
import {
    authSignin,
    authSignup,
    authRefresh,
    authSignout,
    authCheckAdminValid,
    authBootstrapStatus
} from "../endPoints";

// sign in
export async function auth_signin(payload) {
    try {
        const res = await axiosloginst.post(authSignin, payload);
        return res;
    } catch (error) {
        return error.response;
    }
}

// sign up (bootstrap or with setup secret / admin token)
export async function auth_signup(payload, setupSecret?: string) {
    try {
        const headers = setupSecret ? { "x-admin-setup-secret": setupSecret } : {};
        const res = await axiosmaininst.post(authSignup, payload, { headers });
        return res;
    } catch (error) {
        return error.response;
    }
}

// refresh access token
export async function auth_refresh(refreshToken) {
    try {
        const res = await axiosloginst.post(authRefresh, { refreshToken });
        return res;
    } catch (error) {
        return error.response;
    }
}

// check admin valid
export async function auth_check_admin_valid() {
    try {
        const res = await axiosmaininst.get(authCheckAdminValid);
        return res;
    } catch (error) {
        return error.response;
    }
}

// sign out
export async function auth_signout() {
    try {
        const res = await axiosmaininst.post(authSignout);
        return res;
    } catch (error) {
        return error.response;
    }
}

// check whether at least one admin user exists
export async function auth_bootstrap_status() {
    try {
        const res = await axiosloginst.get(authBootstrapStatus);
        return res;
    } catch (error) {
        return error.response;
    }
}

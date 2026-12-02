import Link from "next/link";
import { HiPlusSm } from "react-icons/hi";
import { ADDCURRENCY } from "@/config/coreRoute";

export default function HeaderVCurrency({ listCurrency }) {
    return (
        <div className="pageHeading">
            <div className="appPageHeadingLeft">
                <h2>Manage Currency <b>{listCurrency} items</b></h2>
                <div className="appBradecum">... / Currencies / Manage Currency</div>
            </div>
            <div className="appFilterTableItem">
                <Link href={ADDCURRENCY} className="appAddUserBtn">
                    <HiPlusSm /> <p>Add Currency</p>
                </Link>
            </div>
        </div>
    )
}

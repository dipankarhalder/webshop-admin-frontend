import Link from "next/link";
import { WsIcon } from "@/ui";
import { PlusSm } from "@/ui/wsIcons";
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
                    <WsIcon icon={PlusSm} /> <p>Add Currency</p>
                </Link>
            </div>
        </div>
    )
}

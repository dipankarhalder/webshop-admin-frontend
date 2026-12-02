import Link from "next/link";
import { WsIcon, PageHeading } from "@/ui";
import { PlusSm } from "@/ui/wsIcons";
import { ADDCURRENCY } from "@/config/coreRoute";

export default function HeaderVCurrency({ listCurrency }: { listCurrency: number }) {
    return (
        <PageHeading
            title="Manage Currency"
            count={listCurrency ?? 0}
            breadcrumb="... / Currencies / Manage Currency"
            actions={
                <Link href={ADDCURRENCY} className="appAddUserBtn">
                    <WsIcon icon={PlusSm} /> <p>Add Currency</p>
                </Link>
            }
        />
    );
}

import csvDownload from 'json-to-csv-export';
import Link from "next/link";
import { HiOutlineInboxIn, HiPlusSm } from "react-icons/hi";
import { ADDBUNDLE } from "@/config/coreRoute";

export default function HeaderBundle({ csvlistdownload, listBundles }) {
    const handleDownloadCsv = () => {
        if (!Array.isArray(csvlistdownload) || csvlistdownload.length === 0) return;
        csvDownload({
            data: csvlistdownload,
            filename: 'bundleData',
        });
    };

    return (
        <div className="pageHeading">
            <div className="appPageHeadingLeft">
                <h2>Manage List of Bundles <b>{listBundles ?? 0} items</b></h2>
                <div className="appBradecum">... / Bundles / Manage Bundles</div>
            </div>
            <div className="appFilterTableItem">
                <div className="appDownloadBtn" onClick={handleDownloadCsv}>
                    <HiOutlineInboxIn /> <p>Download CSV</p>
                </div>
                <Link href={ADDBUNDLE} className="appAddUserBtn">
                    <HiPlusSm /> <p>Add Bundle</p>
                </Link>
            </div>
        </div>
    )
}

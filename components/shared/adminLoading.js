import { HiOutlineRefresh } from "react-icons/hi";

export default function AdminLoading() {
    return (
        <div className="appLoadingArea">
            <div className="appCenterLoadingItems">
                <HiOutlineRefresh />
                <p>please wait, we're loading...</p>
            </div>
        </div>
    )
}

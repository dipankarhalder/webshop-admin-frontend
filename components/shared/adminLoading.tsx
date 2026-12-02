import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";

export default function AdminLoading() {
    return (
        <div className="appLoadingArea">
            <div className="appCenterLoadingItems">
                <WsIcon icon={Refresh} />
                <p>please wait, we're loading...</p>
            </div>
        </div>
    )
}

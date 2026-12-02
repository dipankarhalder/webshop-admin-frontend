import Link from "next/link";
import AdminPopup from "@/shared/adminPopup";
import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";

export default function ProcessPop() {
	return (
		<AdminPopup width={"400px"} headingPop={""} disableClose={true}>
			<div className="appConfirmPopupForAdd">
				<span>
					<WsIcon icon={Refresh} />
				</span>
				<h2>Under Construction..</h2>
			</div>
		</AdminPopup>
	);
}

import Link from "next/link";
import AdminPopup from "@/shared/adminPopup";
import { HiOutlineRefresh } from "react-icons/hi";

export default function ProcessPop() {
	return (
		<AdminPopup width={"400px"} headingPop={""} disableClose={true}>
			<div className="appConfirmPopupForAdd">
				<span>
					<HiOutlineRefresh />
				</span>
				<h2>Under Construction..</h2>
			</div>
		</AdminPopup>
	);
}

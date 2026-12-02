import Link from "next/link";
import AdminPopup from "@/shared/adminPopup";
import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";

export default function EditConfirmPop({ linkData, itemData, closePop }) {
	return (
		<AdminPopup width={"400px"} headingPop={""} disableClose={true}>
			<div className="appConfirmPopupForAdd">
				<span>
					<WsIcon icon={Refresh} />
				</span>
				<h2>Confirmation</h2>
				<p>Are you sure? you want to edit the item.</p>
				<div className="appSuccessBtn">
					<Link
						href={{
							pathname: `${linkData}/${itemData.sku}`,
							query: { data: JSON.stringify(itemData) },
						}}
					>
						Edit Item
					</Link>
					<span onClick={() => closePop()}>No</span>
				</div>
			</div>
		</AdminPopup>
	);
}

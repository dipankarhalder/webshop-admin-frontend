import AdminPopup from "@/shared/adminPopup";
import { WsIcon } from "@/ui";
import { Refresh } from "@/ui/wsIcons";

export default function AddConfirmPop({ confirmApiCall, btnValid, loadBtn, closePop, msgTitle }) {
	return (
		<AdminPopup width={"400px"} headingPop={""} disableClose={true}>
			<div className="appConfirmPopupForAdd">
				<span>
					<WsIcon icon={Refresh} />
				</span>
				<h2>Confirmation</h2>
				<p>{msgTitle}</p>
				<div className="appSuccessBtn">
					{btnValid ? (
						<span className="waitBtnSub">Can't Process</span>
					) : (
						<>
							{loadBtn ? (
								<span className="waitBtnSub">Please wait...</span>
							) : (
								<span className="submitBtn" onClick={() => confirmApiCall()}>
									Yes
								</span>
							)}
						</>
					)}
					<span onClick={() => closePop()}>No</span>
				</div>
			</div>
		</AdminPopup>
	);
}

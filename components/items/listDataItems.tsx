import Link from "next/link";
import { useState, useContext, useRef } from "react";
import { VIEWITEM, EDITITEM, DUPITEM } from "@/config/coreRoute";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { ItemsAdminContext } from "@/admin/itemAdminContext";
import { WsIcon } from "@/ui";
import { DotsHorizontal, Pencil, Duplicate, ExternalLink, ChevronDown, ChevronUp } from "@/ui/wsIcons";

export default function ListDataItems({ listItems }) {
	const dropRef = useRef(null);
	const { sortName, sortStatus, filterByName, filterByStatus } = useContext(ItemsAdminContext);

	const [selectId, setSelectId] = useState("");
	useOnClickOutside(dropRef, () => setSelectId(""));
	const selectIdFromList = (itemId) =>
		selectId === itemId ? setSelectId("") : setSelectId(itemId);

	return (
		<div className="appManageDataTable itemDataSet">
			<div className="appTableHeader">
				<div className="tableGameName" onClick={() => filterByName()}>
					Name {sortName ? <WsIcon icon={ChevronDown} /> : <WsIcon icon={ChevronUp} />}
				</div>
				<div className="tableAddDate" onClick={() => filterByName()}>
					SKU {sortName ? <WsIcon icon={ChevronDown} /> : <WsIcon icon={ChevronUp} />}
				</div>
				<div className="tableGameId">Type</div>
				<div className="tableUpdateDate">Price</div>
				<div className="tableStatus" onClick={() => filterByStatus()}>
					Status {sortStatus ? <WsIcon icon={ChevronDown} /> : <WsIcon icon={ChevronUp} />}
				</div>
			</div>
			<div className="appTableBody">
				{[1,2,3,4,5,6].map((item, idx) => (
					<div className="appTableRowItem" key={idx}>
						<div className="tableGameName">
							<Link href={`${VIEWITEM}/dfssdf`}>
								<span></span>
								<p>dsfsdf</p>
							</Link>
						</div>
						<div className="tableAddDate">fgf</div>
						<div className="tableGameId">sdfsdf</div>
						<div className="tableUpdateDate">
							<p className="price">
								Free
							</p>
						</div>
						<div
							className={
								"tableStatus active"
							}
						>
							<p>{"Active"}</p>
							<div className="listHoverItem" onClick={() => selectIdFromList(idx)}>
								<span>
									<WsIcon icon={DotsHorizontal} />
								</span>
							</div>
							{Number(selectId) === 1 && (
								<div className="actionBtns" ref={dropRef}>
									<ul>
										<li>
											<Link href={`${VIEWITEM}/dsfsd`}>
												<WsIcon icon={ExternalLink} /> View Item
											</Link>
										</li>
										<li>
											<Link
												href={{
													pathname: `${EDITITEM}/sdfsdf`,
													// query: { data: JSON.stringify(item) },
												}}
											>
												<WsIcon icon={Pencil} /> Edit Item
											</Link>
										</li>
										<li>
											<Link
												href={{
													pathname: `${DUPITEM}/sdfsd`,
													// query: { data: JSON.stringify(item) },
												}}
											>
												<WsIcon icon={Duplicate} /> Duplicate
											</Link>
										</li>
									</ul>
								</div>
							)}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

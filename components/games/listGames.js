import moment from "moment";
import Link from "next/link";
import Image from "next/image";
import { GameAdminContext } from "@/admin/gameAdminContext";
import { useOnClickOutside } from "@/useHooks/useOnClickOutside";
import { useContext, useRef, useState } from "react";
import { UPDATEIMG, UPLOADING, MULTIUPLOADING } from "@/config/coreRoute";
import { imagePlaceholder } from "@/config/coreFunc";
import {
	HiDotsHorizontal,
	HiChevronDown,
	HiChevronUp,
	HiOutlinePhotograph,
	// HiOutlineSaveAs,
} from "react-icons/hi";

export default function ListGames() {
	const dropRef = useRef(null);
	const {
		sortId,
		sortName,
		sortStatus,
		listGames,
		filterById,
		filterByName,
		filterByStatus,
	} = useContext(GameAdminContext);

	const [selectId, setSelectId] = useState("");
	useOnClickOutside(dropRef, () => setSelectId(""));
	const selectIdFromList = (itemId) =>
		selectId === itemId ? setSelectId("") : setSelectId(itemId);

	return (
		<div className="appManageDataTable gameListCover">
			<div className="appTableHeader">
				<div className="tableGameName" onClick={() => filterByName("ascending")}>
					Name
					{sortName === "ascending" ? <HiChevronDown /> : <HiChevronUp />}
				</div>
				<div className="tableGameId" onClick={() => filterById("idAsc")}>
					ID
					{sortId === "idAsc" ? <HiChevronDown /> : <HiChevronUp />}
				</div>
				<div className="tableAddDate">Create Date</div>
				<div className="tableUpdateDate">Update Date</div>
				<div className="tableStatus" onClick={() => filterByStatus("active")}>
					Status
					{sortStatus === "active" ? <HiChevronDown /> : <HiChevronUp />}
				</div>
			</div>
			<div className="appTableBody">
				{listGames.map((item, idx) => (
					<div className="appTableRowItem" key={idx}>
						<div className="tableGameName">
							<b>
								<span>
									{item.game_xsolla_detailsimg !== null && (
										<Image
											src={
												item.game_xsolla_detailsimg !== null
													? item.game_xsolla_detailsimg
													: imagePlaceholder(
															32,
															item.game_xsolla_name
													  )
											}
											priority
											width={32}
											height={32}
											alt={"WebShopDev"}
										/>
									)}
								</span>
								<p>{item.game_xsolla_name}</p>
							</b>
						</div>
						<div className="tableGameId">
							{item.game_xsolla_id !== null ? item.game_xsolla_id : "-"}
						</div>
						<div className="tableAddDate">
							{moment(item.game_system_adddatetime).format("DD-MM-YYYY")}
						</div>
						<div className="tableUpdateDate">
							{moment(item.game_system_updatedatetime).format("DD-MM-YYYY")}
						</div>
						<div
							className={
								item.game_xsolla_status === "Y"
									? "tableStatus active"
									: "tableStatus inactive"
							}
						>
							<p>
								{item.game_xsolla_status === "Y" ? "Active" : "Inactive"}
							</p>
							<div
								className="listHoverItem"
								onClick={() => selectIdFromList(idx)}
							>
								<span>
									<HiDotsHorizontal />
								</span>
							</div>
							{selectId === idx && (
								<div className="actionBtns" ref={dropRef}>
									<ul>
										<li>
											<Link
												href={{
													pathname: `${UPDATEIMG}/${item.game_xsolla_id}`,
													query: {
														data: JSON.stringify(
															item.game_xsolla_id
														),
													},
												}}
											>
												<HiOutlinePhotograph /> Update Images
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

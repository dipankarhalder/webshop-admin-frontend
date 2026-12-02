import { WsIcon } from "@/ui";
import { DotsHorizontal, Pencil, ExternalLink, ChevronDown, ChevronUp, Duplicate } from "@/ui/wsIcons";
import { VIEWCURRENCIES, EDITCURRENCY, DUPCURRENCY } from "@/config/coreRoute";
import Link from "next/link";

export default function ListVCurrency({
	selectId,
	selectIdFromList,
	dropRef,
	listCurrency,
	sortName,
	filterByName,
	sortSku,
	filterBySku,
	sortStatus,
	filterByStatus,
}) {
	return (
		<div className="appManageDataTable virtualCurrencyData">
			<div className="appTableHeader">
				<div className="tableGameName" onClick={() => filterByName("ascending")}>
					Name
					{/* {sortName === "ascending" ? <WsIcon icon={ChevronDown} /> : <WsIcon icon={ChevronUp} />} */}
				</div>
				<div className="tablesku" onClick={() => filterBySku("ascSku")}>
					SKU
					{/* {sortSku === "ascSku" ? <WsIcon icon={ChevronDown} /> : <WsIcon icon={ChevronUp} />} */}
				</div>
				<div className="tabletype">Type</div>
				<div className="tableprice">Price</div>
				<div className="tableStatus" onClick={() => filterByStatus("active")}>
					Status
					{/* {sortStatus === "active" ? <WsIcon icon={ChevronDown} /> : <WsIcon icon={ChevronUp} />} */}
				</div>
			</div>
			<div className="appTableBody">
				{[1, 2, 3].map((item, idx) => (
					<div className="appTableRowItem" key={idx}>
						<div className="tableGameName">
							<Link href={`${VIEWCURRENCIES}/sku`}>
								<span></span>
								<p>s,vnnfs</p>
							</Link>
						</div>
						<div className="tablesku">SKU</div>
						<div className="tabletype">USD</div>
						<div className="tableprice">
							<p className="free">
							Free
							</p>
						</div>
						<div
							className="tableStatus active"
						>
							<p>Active</p>
							<div className="listHoverItem" onClick={() => selectIdFromList(idx)}>
								<span>
									<WsIcon icon={DotsHorizontal} />
								</span>
							</div>
							{/* {selectId === idx && (
								<div className="actionBtns" ref={dropRef}>
									<ul>
										<li>
											<Link href={`${VIEWCURRENCIES}/${item.sku}`}>
												<WsIcon icon={ExternalLink} /> View Item
											</Link>
										</li>
										<li>
											<Link
												href={{
													pathname: `${EDITCURRENCY}/${item.sku}`,
													query: { data: JSON.stringify(item) },
												}}
											>
												<WsIcon icon={Pencil} /> Edit Item
											</Link>
										</li>
										<li>
											<Link
												href={{
													pathname: `${DUPCURRENCY}/${item.sku}`,
													query: { data: JSON.stringify(item) },
												}}
											>
												<WsIcon icon={Duplicate} /> Duplicate
											</Link>
										</li>
									</ul>
								</div>
							)} */}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

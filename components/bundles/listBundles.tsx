import Link from "next/link";
import { VIEWBUNDLES, EDITBUNDLE, DUPBUNDLE } from "@/config/coreRoute";
import { formatCurrency } from "../../utils/formatNumber";
import { WsIcon } from "@/ui";
import { DotsHorizontal, ExternalLink, Pencil, Duplicate } from "@/ui/wsIcons";

export default function ListBundles({ selectId, selectIdFromList, dropRef, listBundles }) {
	return (
		<div className="appManageDataTable bundleListCover">
			<div className="appTableHeader">
				<div className="tableName">Name</div>
				<div className="tableSku">SKU</div>
				<div className="tableId">ID</div>
				<div className="tablePrice">Price</div>
				<div className="tableStatus">Status</div>
			</div>
			<div className="appTableBody">
				{listBundles.map((item, idx) => (
					<div className="appTableRowItem" key={idx}>
						<div className="tableName">
							<Link href={`${VIEWBUNDLES}/${item.sku}`}>
								<span></span>
								<p>{item.name.en}</p>
							</Link>
						</div>
						<div className="tableSku">{item.sku}</div>
						<div className="tableId">{item.item_id}</div>
						<div className="tablePrice">
							<p className={item.is_free ? "free" : "price"}>
								{item.is_free ? (
									"Free"
								) : (
									formatCurrency(item.prices[0].amount, item.prices[0].currency)
								)}
								<em>
									{!item.is_free && item.virtual_prices.length
										? `(${item.virtual_prices[0].name.en})`
										: ""}
								</em>
							</p>
						</div>
						<div
							className={
								item.is_enabled ? "tableStatus active" : "tableStatus active"
							}
						>
							<p>{item.is_enabled ? "Active" : "Active"}</p>
							<div className="listHoverItem" onClick={() => selectIdFromList(idx)}>
								<span>
									<WsIcon icon={DotsHorizontal} />
								</span>
							</div>
							{selectId === idx && (
								<div className="actionBtns" ref={dropRef}>
									<ul>
										<li>
											<Link href={`${VIEWBUNDLES}/${item.sku}`}>
												<WsIcon icon={ExternalLink} /> View Item
											</Link>
										</li>
										<li>
											<Link
												href={{
													pathname: `${EDITBUNDLE}/${item.sku}`,
													query: { data: JSON.stringify(item) },
												}}
											>
												<WsIcon icon={Pencil} /> Edit Item
											</Link>
										</li>
										<li>
											<Link
												href={{
													pathname: `${DUPBUNDLE}/${item.sku}`,
													query: { data: JSON.stringify(item) },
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

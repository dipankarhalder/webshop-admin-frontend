import AdminPopup from "@/shared/adminPopup";

export default function ListMoreCategory({ moreList, closeMorePopup }) {
	if (!moreList) return null;
	return (
		<AdminPopup
			width={"640px"}
			headingPop={"Complete list of Global Categories"}
			closePopup={closeMorePopup}
			disableClose={false}
		>
			<div className="appPopWrapGlobalCategories">
				<div className="popCategoryName">
					<span>Name: </span>
					<p>{moreList?.category_name || moreList?.attribute_name || "-"}</p>
				</div>
				<div className="popCategoryBody">
					<div className="categoryWrapList">
						{(moreList?.values || []).length > 0 ? (
							moreList.values.map((item, idx) => (
								<div className="categoryItem" key={item?.value_external_id || item?.id || idx}>
									<p>
										{item?.value_external_id
											? `${item.value_external_id}: ${item?.value ?? ""}`
											: item?.value || String(item)}
									</p>
								</div>
							))
						) : (
							<p>No values found</p>
						)}
					</div>
				</div>
			</div>
		</AdminPopup>
	);
}

import AdminPopup from "@/shared/adminPopup";
// import { HiPencil } from "react-icons/hi";

export default function ListMoreCategory({ moreList, closeMorePopup }) {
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
					<p>{moreList.category_name}</p>
				</div>
				<div className="popCategoryBody">
					<div className="categoryWrapList">
						{moreList.values.map((item) => (
							<div className="categoryItem" key={item.id}>
								<p>{item.value}</p>
								{/* <span><HiPencil /></span> */}
							</div>
						))}
					</div>
				</div>
			</div>
		</AdminPopup>
	);
}

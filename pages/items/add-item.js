import Link from "next/link";
import { useState, useContext } from "react";
import { useToggle } from "@/useHooks/useToggle";
import { replaceString } from "@/config/coreFunc";
import { ItemsAdminContext } from "@/admin/itemAdminContext";
import { Toast } from "@/shared/toast";
import { LISTITEMS } from "@/config/coreRoute";
import AdminLayout from "@/layout/adminLayout";
import FormSharedPrice from "@/shared/formSharedPrice";
import FormStoreStatus from "@/shared/formStoreStatus";
import FormSharedAttribute from "@/shared/formSharedAttribute";
import AddItemPop from "@/shared/addItemPop";
import AddConfirmPop from "@/shared/addConfirmPop";

export default function AddItems() {
	let logGameId;
	if (typeof window !== "undefined") {
		logGameId = JSON.parse(localStorage.getItem("gameId"));
	}

	const {
		toastMessage,
		toastOpen,
		addVirtualItemData,
		successPopup,
		closeToast,
		loadBtn,
		warningMsg,
		toggleWarningMsg,
	} = useContext(ItemsAdminContext);
	const [isAvalStore, setIsAvalStore] = useToggle();
	const [initValue, setInitValue] = useState({
		virtual_item_sku: "",
		virtual_item_name: "",
		virtual_item_desc: "",
		virtual_item_long_desc: "",
	});
	const [attrItems, setAttrItems] = useState();
	const [attrValues, setAttrValues] = useState();
	const [priceSts, setPriceSts] = useState(false);
	const [realCurrencyItems, setRealCurrencyItems] = useState([]);
	const [virtualCurrencyItems, setVirtualCurrencyItems] = useState([]);
	const [saveFinalPayload, setSaveFinalPayload] = useState(null);
	const [btnValid, setBtnValid] = useState(false);

	const getRealCurrency = (items) => setRealCurrencyItems(items);
	const getVirtualCurrency = (items) => setVirtualCurrencyItems(items);
	const setPriceSTatus = (item) => setPriceSts(item);
	const getAttrItems = (items) => setAttrItems(items);
	const getAttrValues = (items) => setAttrValues(items);

	const onChangeHandle = (event) => {
		event.preventDefault();
		setInitValue({
			...initValue,
			[event.target.name]: event.target.value,
		});
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		setBtnValid(false);
		const payload = {
			game_xsolla_id: logGameId.value,
			virtual_item_sku: initValue.virtual_item_sku,
			virtual_item_name: initValue.virtual_item_name,
			virtual_item_desc: initValue.virtual_item_desc,
			virtual_item_long_desc: initValue.virtual_item_long_desc,
			virtual_item_status: true,
			is_show_in_store: true,
			is_free: false,
			image_url: "",
			prices: [
				{
					amount: 10,
					currency: "USD",
					is_enabled: true,
					is_default: true,
				},
			],
			vc_prices: [],
			attributes: [
				{
					external_id: "gsg_test_1",
					name: { "en-US": "GSG Test By Priyam" },
					values: [
						{
							external_id: "priyam_test_1",
							value: { "en-US": "10" },
						},
						{
							external_id: "priyam_test_2",
							value: { "en-US": "20" },
						},
					],
				},
			],
		};

		toggleWarningMsg();
		payload.virtual_item_sku !== "" || payload.virtual_item_name !== ""
			? setSaveFinalPayload(payload)
			: setBtnValid(true);
	};

	const finalApiCalls = () => {
		addVirtualItemData(saveFinalPayload);
		setBtnValid(false);
	};

	return (
		<AdminLayout
			layoutProps={{
				title: "Add Items",
				description: "Add Items",
			}}
		>
			<div className="appItemsFormCoverMain">
				<div className="formItemsCoverPage">
					<div className="pageItemsHeading">
						<div className="pageHeadingbrdcm">
							<h2>Add Items</h2>
							<div className="appBradecum">... / Items / Add Items</div>
						</div>
						<Link className="headerLinkApp" href={LISTITEMS}>
							Back to list
						</Link>
					</div>
					<div className="pageItemsFormBody">
						<form onSubmit={handleSubmit}>
							<div className="formRowDivider">
								<div className="fromHeading">
									<h4>Basic Settings</h4>
								</div>
								<div className="formBody">
									<div className="sectionFormItems">
										<label>
											<span>Upload Image</span>
											<input type="file" />
										</label>
										<label>
											<span>Item SKU</span>
											<input
												type="text"
												name="virtual_item_sku"
												value={replaceString(initValue.virtual_item_sku)}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Item name</span>
											<input
												type="text"
												name="virtual_item_name"
												value={initValue.virtual_item_name}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Short Description</span>
											<textarea
												name="virtual_item_desc"
												value={initValue.virtual_item_desc}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Long Description</span>
											<textarea
												name="virtual_item_long_desc"
												value={initValue.virtual_item_long_desc}
												onChange={onChangeHandle}
											/>
										</label>
									</div>
								</div>
							</div>
							{/* <FormSharedPrice
								setPriceSTatus={setPriceSTatus}
								getRealCurrency={getRealCurrency}
								getVirtualCurrency={getVirtualCurrency}
							/>
							<FormStoreStatus
								setIsAvalStore={setIsAvalStore}
								isAvalStore={isAvalStore}
							/>
							<FormSharedAttribute
								getAttrItems={getAttrItems}
								getAttrValues={getAttrValues}
							/> */}
							<div className="appFormBtn">
								<button className="add-btnDetails" type="submit">
									Add Item
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
			{/* {warningMsg && (
				<AddConfirmPop
					confirmApiCall={finalApiCalls}
					loadBtn={loadBtn}
					btnValid={btnValid}
					closePop={toggleWarningMsg}
					msgTitle="Are you sure? you want to add a new item in the list."
				/>
			)}
			{successPopup && <AddItemPop />}
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="error" />
			)} */}
		</AdminLayout>
	);
}

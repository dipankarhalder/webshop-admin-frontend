import { useState, useContext } from "react";
import { useToggle } from "@/useHooks/useToggle";
import { replaceString } from "@/config/coreFunc";
import { Toast } from "@/shared/toast";
import { BundleAdminContext } from "@/admin/bundleAdminContext";
import AdminLayout from "@/layout/adminLayout";
import FormSharedAttribute from "@/shared/formSharedAttribute";
import FormSharedPrice from "@/shared/formSharedPrice";
import FormStoreStatus from "@/shared/formStoreStatus";
import AddConfirmPop from "@/shared/addConfirmPop";
import AddItemPop from "@/shared/addItemPop";

export default function AddBundle() {
	let logGameId;
	if (typeof window !== "undefined") {
		logGameId = JSON.parse(localStorage.getItem("gameId"));
	}

	const {
		toastMessage,
		toastOpen,
		addBundleData,
		successPopup,
		closeToast,
		loadBtn,
		warningMsg,
		toggleWarningMsg,
	} = useContext(BundleAdminContext);

	const [isAvalStore, setIsAvalStore] = useToggle();
	const [initValue, setInitValue] = useState({
		bundle_sku: "",
		bundle_name: "",
		bundle_desc: "",
		bundle_long_desc: "",
	});
	const [realCurrencyItems, setRealCurrencyItems] = useState([]);
	const [virtualCurrencyItems, setVirtualCurrencyItems] = useState([]);
	const [priceSts, setPriceSts] = useState(false);
	const [attrItems, setAttrItems] = useState();
	const [attrValues, setAttrValues] = useState();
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
			bundle_sku: initValue.bundle_sku,
			bundle_name: initValue.bundle_name,
			bundle_desc: initValue.bundle_desc,
			bundle_long_desc: initValue.bundle_long_desc,
			is_enabled: true,
			is_show_in_store: true,
			is_free: true,
			image_url: "",
			prices: [
				{
					amount: 10,
					currency: "USD",
					is_enabled: true,
					is_default: true,
				},
				{
					amount: 8,
					currency: "GBP",
					is_enabled: true,
					is_default: false,
				},
			],
			vc_prices: [
				{
					amount: 10,
					is_default: true,
					sku: "coins",
					is_enabled: true,
				},
			],
			product_type_id: 1,
			content: [
				{
					sku: "item_priyam_1",
					quantity: 1,
				},
			],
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
		payload.bundle_sku !== "" || payload.bundle_name !== ""
			? setSaveFinalPayload(payload)
			: setBtnValid(true);
	};

	const finalApiCalls = () => {
		addBundleData(saveFinalPayload);
		setBtnValid(false);
	};

	return (
		<AdminLayout
			layoutProps={{
				title: "Add Bundle",
				description: "Add Bundle",
			}}
		>
			<div className="appItemsFormCoverMain">
				<div className="formItemsCoverPage">
					<div className="pageItemsHeading">
						<h2>Add Bundle</h2>
						<div className="appBradecum">... / Bundles / Add Bundle</div>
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
											<span>Bundle SKU</span>
											<input
												type="text"
												name="bundle_sku"
												value={replaceString(initValue.bundle_sku)}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Bundle name</span>
											<input
												type="text"
												name="bundle_name"
												value={initValue.bundle_name}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Short Description</span>
											<textarea
												name="bundle_desc"
												value={initValue.bundle_desc}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Long Description</span>
											<textarea
												name="bundle_long_desc"
												value={initValue.bundle_long_desc}
												onChange={onChangeHandle}
											/>
										</label>
									</div>
								</div>
							</div>
							<FormSharedPrice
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
							/>
							<div className="appFormBtn">
								<button className="add-btnDetails" type="submit">
									Add Bundle
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
			{warningMsg && (
				<AddConfirmPop
					confirmApiCall={finalApiCalls}
					loadBtn={loadBtn}
					btnValid={btnValid}
					closePop={toggleWarningMsg}
					msgTitle="Are you sure? you want to add a new bundle in the list."
				/>
			)}
			{successPopup && <AddItemPop />}
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="error" />
			)}
		</AdminLayout>
	);
}

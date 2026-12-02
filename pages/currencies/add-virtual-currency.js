import { useState, useContext } from "react";
import { Toast } from "@/shared/toast";
import { replaceString } from "@/config/coreFunc";
import { CurrencyAdminContext } from "@/admin/currencyAdminContext";
import { CURRENCIES } from "@/config/coreRoute";
import Link from "next/link";
import FormSharedAttribute from "@/shared/formSharedAttribute";
import AdminLayout from "@/layout/adminLayout";
import FormNprice from "@/shared/formNprice";
import AddItemPop from "@/shared/addItemPop";
import AddConfirmPop from "@/shared/addConfirmPop";

export default function AddVirtualCurrency() {
	let logGameId;
	if (typeof window !== "undefined") {
		logGameId = JSON.parse(localStorage.getItem("gameId"));
	}

	const {
		toastMessage,
		toastOpen,
		addVirtualCurrencyData,
		successPopup,
		closeToast,
		loadBtn,
		warningMsg,
		toggleWarningMsg,
	} = useContext(CurrencyAdminContext);

	const [initValue, setInitValue] = useState({
		currency_sku: "",
		currency_name: "",
		description: "",
		long_description: "",
	});
	const [realCurrencyItems, setRealCurrencyItems] = useState("");
	const [priceSts, setPriceSts] = useState(false);
	const [attrItems, setAttrItems] = useState();
	const [attrValues, setAttrValues] = useState();
	const [saveFinalPayload, setSaveFinalPayload] = useState(null);
	const [btnValid, setBtnValid] = useState(false);

	const onChangeHandle = (event) => {
		event.preventDefault();
		setInitValue({
			...initValue,
			[event.target.name]: event.target.value,
		});
	};

	const getRealCurrency = (items) => setRealCurrencyItems(items);
	const setPriceSTatus = (item) => setPriceSts(item);
	const getAttrItems = (items) => setAttrItems(items);
	const getAttrValues = (items) => setAttrValues(items);

	const handleSubmit = (event) => {
		event.preventDefault();
		setBtnValid(false);
		const payload = {
			game_xsolla_id: logGameId.value,
			currency_sku: initValue.currency_sku,
			currency_name: initValue.currency_name,
			is_enabled: true,
			is_free: false,
			order: 1,
			description: initValue.description,
			long_description: initValue.long_description,
			image_url: "",
			price: [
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
		payload.currency_sku !== "" || payload.currency_name !== ""
			? setSaveFinalPayload(payload)
			: setBtnValid(true);
	};

	const finalApiCalls = () => {
		addVirtualCurrencyData(saveFinalPayload);
		setBtnValid(false);
	};

	return (
		<AdminLayout
			layoutProps={{
				title: "Add Currency",
				description: "Add Currency",
			}}
		>
			<div className="appItemsFormCoverMain">
				<div className="formItemsCoverPage">
					<div className="pageItemsHeading">
						<div className="pageHeadingbrdcm">
							<h2>Add Currency</h2>
							<div className="appBradecum">... / Currencies / Add Currency</div>
						</div>
						<Link className="headerLinkApp" href={CURRENCIES}>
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
											<span>SKU</span>
											<input
												type="text"
												name="currency_sku"
												value={replaceString(initValue.currency_sku)}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Item name</span>
											<input
												type="text"
												name="currency_name"
												value={initValue.currency_name}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Short Description</span>
											<textarea
												name="description"
												value={initValue.description}
												onChange={onChangeHandle}
											/>
										</label>
										<label>
											<span>Long Description</span>
											<textarea
												name="long_description"
												value={initValue.long_description}
												onChange={onChangeHandle}
											/>
										</label>
									</div>
								</div>
							</div>
							<FormNprice
								setPriceSTatus={setPriceSTatus}
								getRealCurrency={getRealCurrency}
							/>
							<FormSharedAttribute
								getAttrItems={getAttrItems}
								getAttrValues={getAttrValues}
							/>
							<div className="appFormBtn">
								<button className="add-btnDetails" type="submit">
									Add Currency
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
					msgTitle="Are you sure? you want to add a new currency in the list."
				/>
			)}
			{successPopup && <AddItemPop />}
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="error" />
			)}
		</AdminLayout>
	);
}

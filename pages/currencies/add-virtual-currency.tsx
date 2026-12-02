import { useState } from "react";
import { Toast } from "@/shared/toast";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCreateFormSubmission } from "@/hooks/useCreateFormSubmission";
import { replaceString } from "@/config/coreFunc";
import {
	add_virtual_currency,
	delete_currency_image,
	upload_currency_image,
} from "@/actions/currency";
import { CURRENCIES } from "@/config/coreRoute";
import { PageHeading } from "@/ui";
import FormSharedAttribute from "@/shared/formSharedAttribute";
import { getAdminLayout } from "@/layout/adminLayout";
import FormNprice from "@/shared/formNprice";
import AddItemPop from "@/shared/addItemPop";
import AddConfirmPop from "@/shared/addConfirmPop";
import MediaImageUploadField from "@/shared/MediaImageUploadField";
import type { NextPageWithLayout } from "@/types";

const AddVirtualCurrency: NextPageWithLayout = () => {
	useAuthGuard();
	const { gameId } = useActiveGame();

	const {
		toastMessage,
		toastOpen,
		closeToast,
		warningMsg,
		toggleWarningMsg,
		successPopup,
		loadBtn,
		submitPayload,
	} = useCreateFormSubmission({
		mutationFn: add_virtual_currency,
		invalidateKeys: [["currencies"], ["currency-packages"]],
		redirectTo: CURRENCIES,
		fallbackError: "Failed to add virtual currency.",
	});

	const [initValue, setInitValue] = useState({
		currency_sku: "",
		currency_name: "",
		description: "",
		long_description: "",
	});
	const [realCurrencyItems, setRealCurrencyItems] = useState([]);
	const [priceSts, setPriceSts] = useState(false);
	const [attrItems, setAttrItems] = useState([]);
	const [attrValues, setAttrValues] = useState([]);
	const [imageUrl, setImageUrl] = useState("");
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
			game_xsolla_id: gameId,
			currency_sku: initValue.currency_sku,
			currency_name: initValue.currency_name,
			is_enabled: true,
			is_free: priceSts,
			order: 1,
			description: initValue.description,
			long_description: initValue.long_description,
			image_url: imageUrl,
			price: realCurrencyItems,
			attributes: (attrItems || []).map((attr) => ({
				...attr,
				values: attrValues,
			})),
		};

		toggleWarningMsg();
		payload.currency_sku !== "" || payload.currency_name !== ""
			? setSaveFinalPayload(payload)
			: setBtnValid(true);
	};

	const finalApiCalls = () => {
		submitPayload(saveFinalPayload);
		setBtnValid(false);
	};

	return (
		<>
			<div className="appItemsFormCoverMain">
				<div className="formItemsCoverPage">
					<PageHeading
						variant="items"
						title="Add Currency"
						breadcrumb="... / Currencies / Add Currency"
						backHref={CURRENCIES}
					/>
					<div className="pageItemsFormBody">
						<form onSubmit={handleSubmit}>
							<div className="formRowDivider">
								<div className="fromHeading">
									<h4>Basic Settings</h4>
								</div>
								<div className="formBody">
									<div className="sectionFormItems">
										<MediaImageUploadField
											label="Upload Image"
											fieldName="currency_image"
											value={imageUrl}
											onChange={setImageUrl}
											uploadImage={upload_currency_image}
											deleteImage={delete_currency_image}
										/>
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
		</>
	);
};

AddVirtualCurrency.getLayout = getAdminLayout({
	title: "Add Currency",
	description: "Add Currency",
});

export default AddVirtualCurrency;

import { useState } from "react";
import { PageHeading } from "@/ui";
import { useToggle } from "@/hooks/useToggle";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCreateFormSubmission } from "@/hooks/useCreateFormSubmission";
import { replaceString } from "@/config/coreFunc";
import { LISTBUNDLES } from "@/config/coreRoute";
import { add_bundle_item, delete_bundle_image, upload_bundle_image } from "@/actions/bundle";
import { Toast } from "@/shared/toast";
import { getAdminLayout } from "@/layout/adminLayout";
import FormSharedAttribute from "@/shared/formSharedAttribute";
import FormSharedPrice from "@/shared/formSharedPrice";
import FormStoreStatus from "@/shared/formStoreStatus";
import FormBundleContent from "@/shared/formBundleContent";
import AddConfirmPop from "@/shared/addConfirmPop";
import AddItemPop from "@/shared/addItemPop";
import MediaImageUploadField from "@/shared/MediaImageUploadField";
import type { BundleContentPayloadItem, NextPageWithLayout } from "@/types";

const AddBundle: NextPageWithLayout = () => {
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
		mutationFn: add_bundle_item,
		invalidateKeys: [["bundles"]],
		redirectTo: LISTBUNDLES,
		fallbackError: "Failed to add bundle.",
	});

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
	const [bundleContentItems, setBundleContentItems] = useState<BundleContentPayloadItem[]>([]);
	const [attrItems, setAttrItems] = useState([]);
	const [attrValues, setAttrValues] = useState([]);
	const [imageUrl, setImageUrl] = useState("");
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
			game_xsolla_id: gameId,
			bundle_sku: initValue.bundle_sku,
			bundle_name: initValue.bundle_name,
			bundle_desc: initValue.bundle_desc,
			bundle_long_desc: initValue.bundle_long_desc,
			is_enabled: true,
			is_show_in_store: isAvalStore,
			is_free: priceSts,
			image_url: imageUrl,
			prices: realCurrencyItems,
			vc_prices: virtualCurrencyItems,
			product_type_id: 1,
			content: bundleContentItems,
			attributes: (attrItems || []).map((attr) => ({
				...attr,
				values: attrValues,
			})),
		};

		toggleWarningMsg();
		payload.bundle_sku !== "" || payload.bundle_name !== ""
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
						title="Add Bundle"
						breadcrumb="... / Bundles / Add Bundle"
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
											fieldName="bundle_image"
											value={imageUrl}
											onChange={setImageUrl}
											uploadImage={upload_bundle_image}
											deleteImage={delete_bundle_image}
										/>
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
							<FormBundleContent onChangeContent={setBundleContentItems} />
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
		</>
	);
};

AddBundle.getLayout = getAdminLayout({
	title: "Add Bundle",
	description: "Add Bundle",
});

export default AddBundle;

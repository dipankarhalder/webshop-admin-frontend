import { useState } from "react";
import { PageHeading } from "@/ui";
import { useToggle } from "@/hooks/useToggle";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useActiveGame } from "@/hooks/useActiveGame";
import { useCreateFormSubmission } from "@/hooks/useCreateFormSubmission";
import { replaceString } from "@/config/coreFunc";
import { add_virtual_item, delete_item_image, upload_item_image } from "@/actions/items";
import { Toast } from "@/shared/toast";
import { LISTITEMS } from "@/config/coreRoute";
import { getAdminLayout } from "@/layout/adminLayout";
import FormSharedPrice from "@/shared/formSharedPrice";
import FormStoreStatus from "@/shared/formStoreStatus";
import FormSharedAttribute from "@/shared/formSharedAttribute";
import AddItemPop from "@/shared/addItemPop";
import AddConfirmPop from "@/shared/addConfirmPop";
import MediaImageUploadField from "@/shared/MediaImageUploadField";
import type { NextPageWithLayout } from "@/types";

const AddItems: NextPageWithLayout = () => {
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
		mutationFn: add_virtual_item,
		invalidateKeys: [["items"]],
		redirectTo: LISTITEMS,
		fallbackError: "Failed to add item.",
	});

	const [isAvalStore, setIsAvalStore] = useToggle();
	const [initValue, setInitValue] = useState({
		virtual_item_sku: "",
		virtual_item_name: "",
		virtual_item_desc: "",
		virtual_item_long_desc: "",
	});
	const [attrItems, setAttrItems] = useState([]);
	const [attrValues, setAttrValues] = useState([]);
	const [priceSts, setPriceSts] = useState(false);
	const [realCurrencyItems, setRealCurrencyItems] = useState([]);
	const [virtualCurrencyItems, setVirtualCurrencyItems] = useState([]);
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
			virtual_item_sku: initValue.virtual_item_sku,
			virtual_item_name: initValue.virtual_item_name,
			virtual_item_desc: initValue.virtual_item_desc,
			virtual_item_long_desc: initValue.virtual_item_long_desc,
			virtual_item_status: true,
			is_show_in_store: isAvalStore,
			is_free: priceSts,
			image_url: imageUrl,
			prices: realCurrencyItems,
			vc_prices: virtualCurrencyItems,
			attributes: attrItems.map((attr) => ({
				...attr,
				values: attrValues,
			})),
		};

		toggleWarningMsg();
		payload.virtual_item_sku !== "" || payload.virtual_item_name !== ""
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
						title="Add Items"
						breadcrumb="... / Items / Add Items"
						backHref={LISTITEMS}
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
											fieldName="item_image"
											value={imageUrl}
											onChange={setImageUrl}
											uploadImage={upload_item_image}
											deleteImage={delete_item_image}
										/>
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
									Add Item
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
					msgTitle="Are you sure? you want to add a new item in the list."
				/>
			)}
			{successPopup && <AddItemPop />}
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage="error" />
			)}
		</>
	);
};

AddItems.getLayout = getAdminLayout({
	title: "Add Items",
	description: "Add Items",
});

export default AddItems;

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { currencyList } from "@/config/coreData";
import { useToggle } from "@/hooks/useToggle";
import { useActiveGame } from "@/hooks/useActiveGame";
import { get_all_virtual_currencies } from "@/actions/currency";
import AdminCheckBox from "@/shared/adminCheckBox";
import { WsIcon } from "@/ui";
import { Trash, PlusCircle } from "@/ui/wsIcons";
import type { CurrencyRecord } from "@/types";

export default function FormSharedPrice({ setPriceSTatus, getRealCurrency, getVirtualCurrency }) {
    const { gameId } = useActiveGame();
    const { data: listCurrency = [], isSuccess: isLoadCurrency } = useQuery<CurrencyRecord[]>({
        queryKey: ["currencies", "dropdown", gameId || ""],
        enabled: Boolean(gameId),
        staleTime: 60 * 1000,
        queryFn: async () => {
            const res = await get_all_virtual_currencies({
                game_xsolla_id: gameId || undefined,
                limit: 100,
            });
            if (res?.status !== 200) return [];
            return res.data?.data?.items || [];
        },
    });

    const [realCurrency, setRealCurrency] = useToggle();
    const [virtualCurrency, setVirtualCurrency] = useToggle();

    const [priceOption, setPriceOption] = useState("paid");
    const choosePriceOption = (item) => {
        item === "free" ? setPriceSTatus(true) : setPriceSTatus(false);
        setPriceOption(item);
    }

    const [currencyListData, setCurrencyListData] = useState([
        { amount: "", currency: "", is_enabled: true, is_default: true }
    ]);
    const addNewRowFields = () => {
        setCurrencyListData([...currencyListData, { amount: "", currency: "", is_enabled: true, is_default: false },]);
    };
    const currencyHandleChange = (i, e) => {
        let changeWithNewCurrency = [...currencyListData];
        changeWithNewCurrency[i][e.target.name] = e.target.value;
        setCurrencyListData(changeWithNewCurrency);
        getRealCurrency(changeWithNewCurrency);
    };
    const removeRowCurrency = i => {
        let removeItemFromList = [...currencyListData];
        removeItemFromList.splice(i, 1);
        setCurrencyListData(removeItemFromList);
    };

    const [currencyVirtualListData, setCurrencyVirtualListData] = useState([
        { amount: "", sku: "", is_enabled: true, is_default: true }
    ]);
    const addNewRowVirtualFields = () => {
        setCurrencyVirtualListData([...currencyVirtualListData, { amount: "", sku: "", is_enabled: true, is_default: false },]);
    };
    const currencyVirtualHandleChange = (i, e) => {
        let changeWithNewCurrency = [...currencyVirtualListData];
        changeWithNewCurrency[i][e.target.name] = e.target.value;
        setCurrencyVirtualListData(changeWithNewCurrency);
        getVirtualCurrency(changeWithNewCurrency);
    };
    const removeRowVirtualCurrency = i => {
        let removeItemFromList = [...currencyVirtualListData];
        removeItemFromList.splice(i, 1);
        setCurrencyVirtualListData(removeItemFromList);
    };

    return (
        <div className="formRowDivider">
            <div className="fromHeading">
                <h4>Price Settings</h4>
            </div>
            <div className="formBody">
                <div className="sectionFormItems">
                    <div className="priceSectionItems">
                        <ul>
                            <li
                                className={priceOption === "paid" ? "activePriceOption" : ""}
                                onClick={() => choosePriceOption("paid")}
                            >
                                <span></span>
                                <p>Paid Item</p>
                            </li>
                            <li
                                className={priceOption === "free" ? "activePriceOption" : ""}
                                onClick={() => choosePriceOption("free")}
                            >
                                <span></span>
                                <p>Free Item</p>
                            </li>
                        </ul>
                        {priceOption === "paid" && (
                            <div className="appPaidOptionInItems">
                                <p>Specify the price in at least one currency for this virtual item.</p>
                                <div className="appActualPrice">
                                    <div className="appCheckSection" onClick={setRealCurrency}>
                                        <AdminCheckBox
                                            checkContent="Pricing in real currency"
                                            checkStatus={realCurrency}
                                        />
                                    </div>
                                    {realCurrency && (
                                        <div className="appDefaultCurrency">
                                            <div className="appCurrencySelectItem">
                                                <p>Price in real currency</p>
                                                <div className="appListCurrency">
                                                    <span className="appAddCurrencyItem" onClick={() => addNewRowFields()}>
                                                        <WsIcon icon={PlusCircle} />
                                                    </span>
                                                    {currencyListData.map((element, index) => (
                                                        <div className="appCurrencyItem" key={index}>
                                                            <label className="appPriceCheckBox">
                                                                <input
                                                                    name="is_default"
                                                                    type="radio"
                                                                    value={String(element.is_default ?? "")}
                                                                    onChange={e => currencyHandleChange(index, e)}
                                                                />
                                                            </label>
                                                            <select
                                                                name="currency"
                                                                value={element.currency}
                                                                onChange={e => currencyHandleChange(index, e)}
                                                            >
                                                                <option>Currency</option>
                                                                {currencyList.map(item => (
                                                                    <option key={item.cc} value={item.cc}>
                                                                        {item.value}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            <input
                                                                type="text"
                                                                name="amount"
                                                                value={element.amount}
                                                                onChange={e => currencyHandleChange(index, e)}
                                                            />
                                                            {index ? (
                                                                <span className="appRemoveCurrencyItem" onClick={() => removeRowCurrency(index)}>
                                                                    <WsIcon icon={Trash} />
                                                                </span>
                                                            ) : ""}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="appVirtualPrice">
                                    <div className="appCheckSection" onClick={setVirtualCurrency}>
                                        <AdminCheckBox
                                            checkContent="Pricing in virtual currency"
                                            checkStatus={virtualCurrency}
                                        />
                                    </div>
                                    {virtualCurrency && (
                                        <div className="appCurrencySelectItem">
                                            <p>Price in virtual currency</p>
                                            <div className="appListCurrency">
                                                <span className="appAddCurrencyItem" onClick={() => addNewRowVirtualFields()}>
                                                    <WsIcon icon={PlusCircle} />
                                                </span>
                                                {currencyVirtualListData.map((element, index) => (
                                                    <div className="appCurrencyItem" key={index}>
                                                        <select
                                                            name="sku"
                                                            value={element.sku}
                                                            onChange={e => currencyVirtualHandleChange(index, e)}
                                                        >
                                                            <option value="">SKU</option>
                                                            {isLoadCurrency && (listCurrency || []).map((item, idx) => (
                                                                <option key={idx} value={item.currency_sku}>
                                                                    {item.currency_sku}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <input
                                                            type="text"
                                                            name="amount"
                                                            value={element.amount}
                                                            onChange={e => currencyVirtualHandleChange(index, e)}
                                                        />
                                                        {index ? (
                                                            <span className="appRemoveCurrencyItem" onClick={() => removeRowVirtualCurrency(index)}>
                                                                <WsIcon icon={Trash} />
                                                            </span>
                                                        ) : ""}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

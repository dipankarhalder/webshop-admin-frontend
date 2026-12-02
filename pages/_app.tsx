import "../styles/styles.scss";
import "react-dropdown/style.css";
import Head from "next/head";
import type { AppProps } from "next/app";
import { Fragment, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CombineContext from "../services/combineContext";
import { AuthAdminProvider } from "../services/admin/authAdminContext";
import { ProfileAdminProvider } from "../services/admin/profileAdminContext";
import { GameAdminProvider } from "../services/admin/gameAdminContext";
import { GlobalCategoryProvider } from "../services/admin/globalcatAdminContext";
import { BundleAdminProvider } from "../services/admin/bundleAdminContext";
import { AttributeAdminProvider } from "../services/admin/attributeAdminContext";
import { ItemsAdminProvider } from "../services/admin/itemAdminContext";
import { CurrencyAdminProvider } from "../services/admin/currencyAdminContext";
import { TransactionCategoryProvider } from "../services/admin/transactionAdminContext";

export default function MyApp({ Component, pageProps }: AppProps) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						retry: 1,
						refetchOnWindowFocus: false,
						staleTime: 30 * 1000,
					},
				},
			})
	);

	return (
		<Fragment>
			<Head>
				<meta charSet="utf-8" />
				<meta httpEquiv="X-UA-Compatible" content="IE=edge" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1"
				/>
				<link rel="manifest" href="/manifest.json" />
				<link rel="icon" href="/favicon.png" />
				<meta name="theme-color" content="#000000" />
				<meta name="msapplication-TileColor" content="#ffffff" />
			</Head>
			<QueryClientProvider client={queryClient}>
				<CombineContext
					components={[
						AuthAdminProvider,
						ProfileAdminProvider,
						GameAdminProvider,
						GlobalCategoryProvider,
						BundleAdminProvider,
						AttributeAdminProvider,
						ItemsAdminProvider,
						CurrencyAdminProvider,
						TransactionCategoryProvider,
					]}
				>
					<Component {...pageProps} />
				</CombineContext>
			</QueryClientProvider>
		</Fragment>
	);
}

// add item payload
{
	/*const payload = {
		    game_xsolla_id: logGameId.value,
		    virtual_item_sku: initValue.virtual_item_sku,
		    virtual_item_name: initValue.virtual_item_name,
		    virtual_item_desc: initValue.virtual_item_desc,
		    virtual_item_long_desc: initValue.virtual_item_long_desc,
		    virtual_item_status: true,
		    is_show_in_store: isAvalStore,
		    is_free: `${priceSts}`,
		    image_url: "",
		    price: realCurrencyItems &&
		        realCurrencyItems.map(item => {
		            return {
		                amount: parseInt(item.amount),
		                currency: item.currency,
		                is_default: item.is_default,
		                is_enabled: item.is_enabled
		            }
		        }),
		    vc_prices: virtualCurrencyItems,
		    attributes: [{
		        external_id: attrItems && attrItems[0].external_id,
		        name: attrItems && attrItems[0].name,
		        values: attrValues,
		    }],
		}*/
}

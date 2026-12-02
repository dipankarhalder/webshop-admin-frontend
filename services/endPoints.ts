const gatewayUrl = process.env.NEXT_PUBLIC_API_GATEWAY_URL;

export const authBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:8000";
export const settingsBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_SETTINGS_API_URL || "http://localhost:8001";
export const gamesBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_GAMES_API_URL || "http://localhost:8002";
export const attributesBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_ATTRIBUTES_API_URL || "http://localhost:8003";
export const itemsBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_ITEMS_API_URL || "http://localhost:8004";
export const bundlesBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_BUNDLES_API_URL || "http://localhost:8005";
export const currencyBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_CURRENCY_API_URL || "http://localhost:8006";
export const transactionsBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_TRANSACTIONS_API_URL || "http://localhost:8007";
export const usersBaseUrl = gatewayUrl || process.env.NEXT_PUBLIC_USERS_API_URL || "http://localhost:8008";

// Default base URL for axios instances (full URLs override axios baseURL)
export const baseUrl = authBaseUrl;

// ws-admin-auth
export const authSignin = `${authBaseUrl}/api/v1/auth/signin`;
export const authSignup = `${authBaseUrl}/api/v1/auth/signup`;
export const authRefresh = `${authBaseUrl}/api/v1/auth/refresh`;
export const authSignout = `${authBaseUrl}/api/v1/auth/signout`;
export const authCheckAdminValid = `${authBaseUrl}/api/v1/auth/check`;
export const authBootstrapStatus = `${authBaseUrl}/api/v1/auth/bootstrap-status`;

// ws-admin-settings
export const changeUserPassword = `${settingsBaseUrl}/api/v1/settings/change-password`;

// ws-admin-users
export const userList = `${usersBaseUrl}/api/v1/users`;
export const getAllUsers = `${usersBaseUrl}/api/v1/users/getall`;
export const getUserByIdOrEmail = `${usersBaseUrl}/api/v1/users/get`;
export const addUser = `${usersBaseUrl}/api/v1/users/add`;
export const updateUser = `${usersBaseUrl}/api/v1/users/update`;
export const softDeleteUser = `${usersBaseUrl}/api/v1/users/soft-delete`;
export const deleteUser = `${usersBaseUrl}/api/v1/users`;
export const userSignup = `${usersBaseUrl}/api/v1/users/signup`;
export const userSignin = `${usersBaseUrl}/api/v1/users/signin`;

// ws-admin-games
export const getAllGames = `${gamesBaseUrl}/api/v1/manage`;
export const getGameById = `${gamesBaseUrl}/api/v1/get`;
export const addGame = `${gamesBaseUrl}/api/v1/games/add`;
export const editGame = `${gamesBaseUrl}/api/v1/games/edit`;
export const softDeleteGame = `${gamesBaseUrl}/api/v1/games/soft-delete`;
export const deleteGame = `${gamesBaseUrl}/api/v1/games`;
export const syncGames = `${gamesBaseUrl}/api/v1/sync`;
export const updateImage = `${gamesBaseUrl}/api/v1/update`;
export const singleImage = `${gamesBaseUrl}/api/v1/upload/single`;
export const multipleImage = `${gamesBaseUrl}/api/v1/upload/multiple`;
export const deleteGameImage = `${gamesBaseUrl}/api/v1/upload`;

// ws-admin-bundles
export const getAllBundles = `${bundlesBaseUrl}/api/v1/bundles/getall`;
export const getDetails = `${bundlesBaseUrl}/api/v1/bundles/get`;
export const addBundle = `${bundlesBaseUrl}/api/v1/bundles/add`;
export const updateBundle = `${bundlesBaseUrl}/api/v1/bundles/edit`;
export const softDeleteBundle = `${bundlesBaseUrl}/api/v1/bundles/soft-delete`;
export const deleteBundle = `${bundlesBaseUrl}/api/v1/bundles`;
export const uploadBundleImage = `${bundlesBaseUrl}/api/v1/bundles/upload`;
export const deleteBundleImage = `${bundlesBaseUrl}/api/v1/bundles/upload`;

// ws-admin-attributes
export const getAllAttribute = `${attributesBaseUrl}/api/v1/attributes/getall`;
export const getAttribute = `${attributesBaseUrl}/api/v1/attributes/get`;
export const addAttribute = `${attributesBaseUrl}/api/v1/attributes/add`;
export const editAttribute = `${attributesBaseUrl}/api/v1/attributes/edit`;
export const softDeleteAttribute = `${attributesBaseUrl}/api/v1/attributes/soft-delete`;
export const deleteAttribute = `${attributesBaseUrl}/api/v1/attributes`;
export const addAttrValue = `${attributesBaseUrl}/api/v1/attributes/value/add`;
export const allAttrItems = `${attributesBaseUrl}/api/v1/attributes/getall`;

// ws-admin-items
export const getAllItems = `${itemsBaseUrl}/api/v1/items/getall`;
export const addVirtualItem = `${itemsBaseUrl}/api/v1/items/add`;
export const getvItem = `${itemsBaseUrl}/api/v1/items/get`;
export const updateItem = `${itemsBaseUrl}/api/v1/items/update`;
export const softDeleteItem = `${itemsBaseUrl}/api/v1/items/soft-delete`;
export const deleteItem = `${itemsBaseUrl}/api/v1/items`;
export const uploadItemImage = `${itemsBaseUrl}/api/v1/items/upload`;
export const deleteItemImage = `${itemsBaseUrl}/api/v1/items/upload`;

// ws-admin-currency
export const getAllVirtualCurrency = `${currencyBaseUrl}/api/v1/currency/getall`;
export const getVirtualCurrency = `${currencyBaseUrl}/api/v1/currency/get`;
export const addVirtualCurrency = `${currencyBaseUrl}/api/v1/currency/add`;
export const editVirtualCurrency = `${currencyBaseUrl}/api/v1/currency/edit`;
export const softDeleteCurrency = `${currencyBaseUrl}/api/v1/currency/soft-delete`;
export const deleteCurrency = `${currencyBaseUrl}/api/v1/currency`;
export const uploadCurrencyImage = `${currencyBaseUrl}/api/v1/currency/upload`;
export const deleteCurrencyImage = `${currencyBaseUrl}/api/v1/currency/upload`;

// ws-admin-transactions
export const getAllTransactions = `${transactionsBaseUrl}/api/v1/txns`;
export const getAllTransactionsPost = `${transactionsBaseUrl}/api/v1/txns/getall`;
export const getTransactionDetails = `${transactionsBaseUrl}/api/v1/txns/get`;
export const createOrder = `${transactionsBaseUrl}/api/v1/txns/create-order`;
export const updateTransactionStatus = `${transactionsBaseUrl}/api/v1/txns/status`;
export const softDeleteTransaction = `${transactionsBaseUrl}/api/v1/txns/soft-delete`;
export const deleteTransaction = `${transactionsBaseUrl}/api/v1/txns`;
export const txnGenerateCard = `${transactionsBaseUrl}/api/v1/txns/generate-card`;
export const txnCreatePaymentToken = `${transactionsBaseUrl}/api/v1/txns/create-payment-token`;
export const txnPay = `${transactionsBaseUrl}/api/v1/txns/pay`;
export const txnPaymentStatus = `${transactionsBaseUrl}/api/v1/txns/status`;

// Legacy global category endpoints (kept for compatibility)
export const getGlobalCategory = `${attributesBaseUrl}/api/v1/attributes/getall`;
export const addGlobalCategory = `${attributesBaseUrl}/api/v1/attributes/add`;
export const viewGlobalCategory = `${attributesBaseUrl}/api/v1/attributes/get`;
export const getOnlyCategories = `${attributesBaseUrl}/api/v1/attributes/getall`;
export const categoryValueAdd = `${attributesBaseUrl}/api/v1/attributes/value/add`;

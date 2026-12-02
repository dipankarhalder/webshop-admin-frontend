import Head from "next/head";
import { Fragment, useState, useContext, useEffect } from "react";
import { AuthAdminContext } from "@/admin/authAdminContext";
import AdminSidebar from "@/shared/adminSidebar";
import AdminHeader from "@/shared/adminHeader";
import MainGameId from "@/selectGame/mainGameId";

export default function AdminLayout({ children, layoutProps }) {
    let logGameId;
    if (typeof window !== 'undefined') {
        logGameId = JSON.parse(localStorage.getItem("gameId"));
    }

    const { title, description } = layoutProps;
    const { getDropGames } = useContext(AuthAdminContext);

    const [gameSelPop, setGameSelPop] = useState(false);
    const closeGamePopup = () => setGameSelPop(false);
    const openGamePopup = () => {
        setGameSelPop(true);
        getDropGames();
    }

    const [showGameText, setShowGameText] = useState(null);
    const setShowGameItem = (item) => setShowGameText(item);

    useEffect(() => {
        if (!logGameId) {
            getDropGames();
            setGameSelPop(true);
        }
    }, []);

    return (
        <Fragment>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
            </Head>
            <div className="adminCoverWrapper">
                <AdminSidebar />
                <div className="adminMainCover">
                    <AdminHeader
                        openGamePopup={openGamePopup}
                        showGameText={showGameText}
                    />
                    <div className="coverAdmin">{children}</div>
                </div>
            </div>
            {gameSelPop && (
                <MainGameId
                    closeGamePopup={closeGamePopup}
                    setShowGameItem={setShowGameItem}
                />
            )}
        </Fragment>
    );
}

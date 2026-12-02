import Head from "next/head";
import { Fragment, useState, useContext, useEffect } from "react";
import type { ReactElement, ReactNode } from "react";
import adminStyles from "../../styles/admin.module.scss";
import { AuthAdminContext } from "@/admin/authAdminContext";
import AdminSidebar from "@/shared/adminSidebar";
import AdminHeader from "@/shared/adminHeader";
import MainGameId from "@/selectGame/mainGameId";
import type { LayoutProps } from "@/types";

export default function AdminLayout({
	children,
	layoutProps,
}: {
	children: ReactNode;
	layoutProps: LayoutProps;
}) {
	const { title, description } = layoutProps;
	const { activeGame, isGameResolved, getDropGames } = useContext(AuthAdminContext);

	const [gameSelPop, setGameSelPop] = useState(false);
	const closeGamePopup = () => setGameSelPop(false);
	const openGamePopup = () => {
		setGameSelPop(true);
		getDropGames();
	};

	useEffect(() => {
		if (isGameResolved && !activeGame) {
			getDropGames();
			setGameSelPop(true);
		}
	}, [activeGame, getDropGames, isGameResolved]);

	return (
		<Fragment>
			<Head>
				<title>{title}</title>
				<meta name="description" content={description} />
			</Head>
			<div className={adminStyles.adminShell}>
				<div className="adminCoverWrapper">
					<AdminSidebar />
					<div className="adminMainCover">
						<AdminHeader openGamePopup={openGamePopup} />
						<div className="coverAdmin">{children}</div>
					</div>
				</div>
				{gameSelPop && <MainGameId closeGamePopup={closeGamePopup} />}
			</div>
		</Fragment>
	);
}

export function getAdminLayout(layoutProps: LayoutProps) {
	return function AdminPageLayout(page: ReactElement) {
		return <AdminLayout layoutProps={layoutProps}>{page}</AdminLayout>;
	};
}

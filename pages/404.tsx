import Image from "next/image";
import Link from "next/link";
import mainLogo from "@/images/logo.png";
import { ADMINLOGIN } from "@/config/coreRoute";

export default function PageNotFound() {
	return (
		<div className="adminLoading">
			<span className="logoLoading">
				<Image src={mainLogo} width={168} height={64} alt={"WebShopDev"} />
			</span>
			<div className="notFound">
				<h4>404</h4>
				<p>Something's missing.</p>
				<Link href={ADMINLOGIN}>Go Back</Link>
			</div>
		</div>
	);
}

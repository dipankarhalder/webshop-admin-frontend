import Image from "next/image";
import Router from "next/router";
import { useState, useEffect } from "react";
import { ADMINLOGIN, ADMINREGISTER } from "@/config/coreRoute";
import { auth_bootstrap_status } from "@/actions/auth";
import mainLogo from "@/images/logo.png";

export default function Admin() {
  const [loadBar, setLoadBar] = useState(false);

  useEffect(() => {
    setLoadBar(true);
    let cancelled = false;
    auth_bootstrap_status().then((res) => {
      if (cancelled) return;
      const hasAdmin = Boolean(res?.data?.data?.hasAdmin);
      Router.replace(hasAdmin ? ADMINLOGIN : ADMINREGISTER);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="adminLoading">
      <span className="logoLoading">
        <Image src={mainLogo} width={168} height={64} alt={"WebShopDev"} />
      </span>
      <p>
        Please wait...
        <br />
        Loading may take up to few minute.
      </p>
      <div className="loadingBar">
        <span className={loadBar ? "activeLoading" : ""}></span>
      </div>
    </div>
  );
}

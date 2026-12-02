/* import: react and next dependancies */
import Image from "next/image";
import Router from "next/router";
import { useState, useEffect } from "react";

/* import: all components */
import { ADMINLOGIN } from "@/config/coreRoute";

/* import: all images */
import mainLogo from "@/images/logo.png";

export default function Admin() {
  const [loadBar, setLoadBar] = useState(false);

  useEffect(() => {
    setLoadBar(true);
    setTimeout(() => {
      Router.push(ADMINLOGIN);
    }, 2000);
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

// need to talk about 1. attribute, 2. catalog

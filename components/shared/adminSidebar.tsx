/* import: react and next dependancies */
import { useContext, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

/* import: other depencency */
import { WsIcon } from "@/ui";
import { ChevronDown, ChevronUp } from "@/ui/wsIcons";

/* import: file path and router */
import logo from "@/images/logo.png";
import { DASHBOARD } from "@/config/coreRoute";
import { adminSideBarInfo } from "@/config/coreData";

/* import: store context files */
import { AuthAdminContext } from "@/admin/authAdminContext";

export default function AdminSidebar() {
  const router = useRouter();

  /* sidebar navigation toggle */
  const [openSubSide, setOpenSubSide] = useState(null);
  const isOpenSubSide = (valItem) => setOpenSubSide(valItem);

  /* handle signout */
  const { handle_signout } = useContext(AuthAdminContext);

  return (
    <div className="sideBarInformation">
      <div className="adminLogo">
        <Link href={DASHBOARD}>
          <span>
            <Image
              src={logo}
              priority
              width={100}
              height={38}
              alt={"WebShopDev"}
            />
          </span>
        </Link>
      </div>
      <ul>
        {adminSideBarInfo.map((item, idx) => (
          <li
            key={idx}
            className={router.pathname === item.linksItem ? "active" : ""}
          >
            {item.subChild ? (
              <div className="appMainMenu">
                <div
                  className={
                    item.name === openSubSide
                      ? "appMainMenuHeading actvItem"
                      : "appMainMenuHeading"
                  }
                  onClick={() => isOpenSubSide(item.name)}
                >
                  <span>{item.icons}</span>
                  <p>{item.name}</p>
                  <em>
                    {item.name === openSubSide ? (
                      <WsIcon icon={ChevronUp} />
                    ) : (
                      <WsIcon icon={ChevronDown} />
                    )}
                  </em>
                </div>
                {item.name === openSubSide && (
                  <div className="appMainMenuBody">
                    <ul>
                      {item.subChildList.map((itm, idx) => (
                        <li
                          key={idx}
                          className={
                            router.pathname === item.linksItem ? "active" : ""
                          }
                        >
                          <Link href={itm.linksItem}>
                            <p>{itm.name}</p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : item.name === "Logout" ? (
              <div className="appMainLogoutMenu" onClick={() => handle_signout()}>
                <span>{item.icons}</span>
                <p>{item.name}</p>
              </div>
            ) : (
              <Link href={item.linksItem} className="appMainMenuOnlylink">
                <span>{item.icons}</span>
                <p>{item.name}</p>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

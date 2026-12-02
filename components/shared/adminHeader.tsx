import Link from "next/link";
import { useContext, useState, useEffect, useRef } from "react";
import { envSelDropdown } from "@/config/coreData";
import { CHANGEPASSWORD } from "@/config/coreRoute";
import { AuthAdminContext } from "@/admin/authAdminContext";
import { WsIcon, DropdownSelect } from "@/ui";
import { Cog, UserCircle, ChevronDown, ColorSwatch, InboxIn, Key, ExternalLink, ExclamationCircle } from "@/ui/wsIcons";

export default function AdminHeader({ showGameText, openGamePopup }) {
    let logGameId;
    if (typeof window !== 'undefined') {
        logGameId = JSON.parse(localStorage.getItem("gameId"));
    }

    const fetchRef = useRef(false);
    const { userInfo, isLoadUserInfo, handle_signout, handle_valid_user } = useContext(AuthAdminContext);

    const [gameLoaclId, setGameLoaclId] = useState(null);
    const [selValue, setSelValue] = useState(null);
    const onHandleEnvChange = (item) => setSelValue(item);

    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        setGameLoaclId(logGameId);
        handle_valid_user();
    }, []);

    return (
        <div className="adminHeader">
            <div className="adminMiddle">
                <div className="appSelectGame">
                    <div className="gameCoverItem" onClick={() => openGamePopup()}>
                        <WsIcon icon={ColorSwatch} />
                        {/* {showGameText ?
                            (<p>{showGameText.label}</p>) :
                            gameLoaclId ?
                                (<p>{gameLoaclId.label}</p>) :
                                (<p>Choose a game</p>)
                        } */}
                        <p>Choose a game</p>
                        <em><WsIcon icon={ExternalLink} /></em>
                    </div>
                </div>
            </div>
            <div className="authRightNotification">
                <div className="appEnvSelectbox">
                    <DropdownSelect
                        data={envSelDropdown}
                        value={selValue?.value || envSelDropdown[0]?.value}
                        initItem={envSelDropdown[0]?.label || "Select an option"}
                        onSelect={onHandleEnvChange}
                    />
                </div>
                <ul>
                    {isLoadUserInfo && (
                        <li>
                            <div className="appLogout">
                                <WsIcon icon={UserCircle} />
                                <p>{userInfo.admin_user_email.split("@")[0]}</p>
                                <em><WsIcon icon={ChevronDown} /></em>
                            </div>
                            <div className="appUserInfo">
                                <div className="appUserInfoRow">
                                    <div className="appUserHeaderInfoCover" title={userInfo.admin_user_email}>
                                        <span><WsIcon icon={InboxIn} /></span>
                                        <p className="emailUser">{userInfo.admin_user_email}</p>
                                    </div>
                                </div>
                                <div className="appUserInfoRow">
                                    <div className="appUserHeaderInfoCover">
                                        <span><WsIcon icon={Cog} /></span>
                                        <Link href="/" className="emailUser">Settings</Link>
                                    </div>
                                    <div className="appUserHeaderInfoCover">
                                        <span><WsIcon icon={Key} /></span>
                                        <Link href={CHANGEPASSWORD} className="emailUser">Change Password</Link>
                                    </div>
                                    <div className="appUserHeaderInfoCover">
                                        <span><WsIcon icon={ExclamationCircle} /></span>
                                        <Link href="/" className="emailUser">Help Center</Link>
                                    </div>
                                </div>
                                <div className="appUserInfoRow">
                                    <div className="appUserHeaderInfoCover" onClick={() => handle_signout()}>
                                        <span><WsIcon icon={ExternalLink} /></span>
                                        <p className="emailUser">Logout</p>
                                    </div>
                                </div>
                            </div>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}

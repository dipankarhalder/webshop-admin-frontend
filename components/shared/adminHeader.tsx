import Link from "next/link";
import Dropdown from "react-dropdown";
import { useContext, useState, useEffect, useRef } from "react";
import { envSelDropdown } from "@/config/coreData";
import { CHANGEPASSWORD } from "@/config/coreRoute";
import { AuthAdminContext } from "@/admin/authAdminContext";
import { HiOutlineCog, HiOutlineUserCircle, HiChevronDown, HiChevronUp, HiOutlineColorSwatch, HiOutlineInboxIn, HiOutlineKey, HiOutlineExternalLink, HiOutlineExclamationCircle } from "react-icons/hi";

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
                        <HiOutlineColorSwatch />
                        {/* {showGameText ?
                            (<p>{showGameText.label}</p>) :
                            gameLoaclId ?
                                (<p>{gameLoaclId.label}</p>) :
                                (<p>Choose a game</p>)
                        } */}
                        <p>Choose a game</p>
                        <em><HiOutlineExternalLink /></em>
                    </div>
                </div>
            </div>
            <div className="authRightNotification">
                <div className="appEnvSelectbox">
                    <Dropdown
                        options={envSelDropdown}
                        onChange={onHandleEnvChange}
                        value={envSelDropdown[0].label}
                        placeholder="Select an option"
                        arrowClosed={<HiChevronDown />}
                        arrowOpen={<HiChevronUp />}
                    />
                </div>
                <ul>
                    {isLoadUserInfo && (
                        <li>
                            <div className="appLogout">
                                <HiOutlineUserCircle />
                                <p>{userInfo.admin_user_email.split("@")[0]}</p>
                                <em><HiChevronDown /></em>
                            </div>
                            <div className="appUserInfo">
                                <div className="appUserInfoRow">
                                    <div className="appUserHeaderInfoCover" title={userInfo.admin_user_email}>
                                        <span><HiOutlineInboxIn /></span>
                                        <p className="emailUser">{userInfo.admin_user_email}</p>
                                    </div>
                                </div>
                                <div className="appUserInfoRow">
                                    <div className="appUserHeaderInfoCover">
                                        <span><HiOutlineCog /></span>
                                        <Link href="/" className="emailUser">Settings</Link>
                                    </div>
                                    <div className="appUserHeaderInfoCover">
                                        <span><HiOutlineKey /></span>
                                        <Link href={CHANGEPASSWORD} className="emailUser">Change Password</Link>
                                    </div>
                                    <div className="appUserHeaderInfoCover">
                                        <span><HiOutlineExclamationCircle /></span>
                                        <Link href="/" className="emailUser">Help Center</Link>
                                    </div>
                                </div>
                                <div className="appUserInfoRow">
                                    <div className="appUserHeaderInfoCover" onClick={() => handle_signout()}>
                                        <span><HiOutlineExternalLink /></span>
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

import { WsIcon } from "@/ui";
import { CheckCircle, XIcon, XCircle } from "@/ui/wsIcons";

export const Toast = (props) => {
    return (
        <div className={`app-toast-message ${props.typeMessage}`}>
            <span>
                {props.typeMessage === 'success' ? <WsIcon icon={CheckCircle} /> : <WsIcon icon={XCircle} />}
            </span>
            <p>{props.toastMessage}</p>
            <b className="app-close-btn" onClick={props.closeToast}>
                <WsIcon icon={XIcon} />
            </b>
        </div>
    );
};
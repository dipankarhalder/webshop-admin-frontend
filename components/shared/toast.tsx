import { HiCheckCircle, HiOutlineX, HiXCircle } from 'react-icons/hi';

export const Toast = (props) => {
    return (
        <div className={`app-toast-message ${props.typeMessage}`}>
            <span>
                {props.typeMessage === 'success' ? <HiCheckCircle /> : <HiXCircle />}
            </span>
            <p>{props.toastMessage}</p>
            <b className="app-close-btn" onClick={props.closeToast}>
                <HiOutlineX />
            </b>
        </div>
    );
};
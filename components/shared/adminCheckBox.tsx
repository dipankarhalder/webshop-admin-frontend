import React from 'react'

export default function AdminCheckBox({ checkContent, checkStatus }) {
    return (
        <div className="appCheckBoxItem">
            <span className={checkStatus ? "activeCheck" : "inactiveCheck"}></span>
            <p>{checkContent}</p>
        </div>
    )
}

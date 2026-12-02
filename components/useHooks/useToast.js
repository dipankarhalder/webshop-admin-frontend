import { useState } from 'react';

export const useToast = () => {
    const [toastMessage, isToastMessage] = useState('');
    const [toastOpen, isToastOpen] = useState(false);

    const openToast = () => {
        isToastOpen(true);
        setTimeout(() => {
            isToastOpen(false);
            isToastMessage('');
        }, 10000);
    };

    const closeToast = () => {
        isToastOpen(false);
        isToastMessage('');
    };

    return {
        toastMessage,
        isToastMessage,
        toastOpen,
        openToast,
        closeToast
    };
};
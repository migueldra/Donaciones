import { useState, useEffect } from 'react';

export function useHanukkahModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const modalClosed = sessionStorage.getItem('hanukkah-modal-closed');
        if (!modalClosed) {
            setTimeout(() => {
                setIsOpen(true);
            }, 300);
        }
    }, []);

    const closeModal = () => {
        setIsOpen(false);
        sessionStorage.setItem('hanukkah-modal-closed', 'true');
    };

    return { isOpen, closeModal };
}

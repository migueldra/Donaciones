import { useState } from 'react';

export function useFAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return { openIndex, toggleFAQ };
}

import { useState } from 'react';

export function useDonation() {
    const [selectedAmount, setSelectedAmount] = useState(0);
    const [customAmount, setCustomAmount] = useState('');
    const [error, setError] = useState('');
    const [activeButton, setActiveButton] = useState(null);

    const selectAmount = (amount) => {
        setSelectedAmount(amount);
        setCustomAmount('');
        setError('');
        setActiveButton(amount);
    };

    const selectCustom = () => {
        setActiveButton('custom');
        setSelectedAmount(0);
        setError('');
    };

    const handleCustomAmountChange = (value) => {
        setCustomAmount(value);
        
        if (value.trim() === '') {
            setError('');
            setSelectedAmount(0);
            return;
        }

        const numericValue = parseFloat(value);

        if (isNaN(numericValue)) {
            setError('Por favor, ingresa un número válido');
            setSelectedAmount(0);
            return;
        }

        if (numericValue <= 0) {
            setError('El monto debe ser mayor a $0');
            setSelectedAmount(0);
            return;
        }

        if (numericValue < 1) {
            setError('El monto mínimo es $1');
            setSelectedAmount(0);
            return;
        }

        setError('');
        setSelectedAmount(numericValue);
    };

    const handleContinue = () => {
        if (selectedAmount > 0) {
            alert(`Redirigiendo al proceso de pago por $${selectedAmount.toFixed(2)}...\n\nEn una implementación real, aquí se conectaría con la pasarela de pago.`);
        }
    };

    return {
        selectedAmount,
        customAmount,
        error,
        activeButton,
        selectAmount,
        selectCustom,
        handleCustomAmountChange,
        handleContinue
    };
}

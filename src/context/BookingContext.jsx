import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext({});

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedModel, setSelectedModel] = useState('');

    const openBookingModal = (modelName = '') => {
        setSelectedModel(modelName);
        setIsBookingModalOpen(true);
    };

    const closeBookingModal = () => {
        setIsBookingModalOpen(false);
        setSelectedModel('');
    };

    const value = {
        isBookingModalOpen,
        selectedModel,
        openBookingModal,
        closeBookingModal,
    };

    return (
        <BookingContext.Provider value={value}>
            {children}
        </BookingContext.Provider>
    );
};

export default BookingContext;

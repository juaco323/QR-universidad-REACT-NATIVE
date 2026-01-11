import React, { createContext, useState, useEffect, useContext } from 'react';
import { StorageService, SaveQRResult } from '../services/StorageService';
import { NotificationService } from '../services/NotificationService';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [qrs, setQrs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleTheme = () => setIsDarkMode(prev => !prev);

    const loadQRs = async () => {
        setLoading(true);
        const list = await StorageService.getAllQRs();
        setQrs(list);
        setLoading(false);
    };

    useEffect(() => {
        loadQRs();
    }, []);

    const saveQR = async (qr) => {
        const result = await StorageService.saveQR(qr);
        if (result === SaveQRResult.Success) {
            await loadQRs();
        }
        return result;
    };

    const deleteQR = async (id) => {
        await StorageService.deleteQR(id);
        await loadQRs();
    };

    const updateQR = async (qr) => {
        await StorageService.updateQR(qr);
        await loadQRs();
    };

    return (
        <AppContext.Provider value={{
            qrs,
            loading,
            isDarkMode,
            toggleTheme,
            loadQRs,
            saveQR,
            deleteQR,
            updateQR
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);

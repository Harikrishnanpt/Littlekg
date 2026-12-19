import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [isSidebarMode, setIsSidebarMode] = useState(() => {
        try {
            const item = window.localStorage.getItem('sidebarMode');
            return item === 'true' ? true : false;
        } catch (error) {
            return false;
        }
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('dark'); // Force remove dark mode
        window.localStorage.setItem('sidebarMode', isSidebarMode);
        window.localStorage.setItem('theme', 'light');
    }, [isSidebarMode]);

    const toggleSidebarMode = () => setIsSidebarMode(prev => !prev);

    return (
        <ThemeContext.Provider value={{ isDarkMode: false, isSidebarMode, toggleSidebarMode }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);

import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('language') || 'en';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    const t = (key, category, moduleId) => {
        if (!translations[language]) return key;
        if (category && moduleId) {
            return translations[language][category]?.[moduleId]?.[key] || translations['en'][category]?.[moduleId]?.[key] || key;
        }
        return translations[language][key] || translations['en'][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const translations = {
    en: {
        welcome: 'Welcome',
        start_quest: 'Start Quest',
        interactive_universe: 'Interactive Universe',
        discovery_hub: 'The Discovery Hub',
        login: 'Login',
        join_now: 'Join Now',
        dashboard: 'Dashboard',
        admin: 'Admin',
        logout: 'Logout'
    },
    ml: {
        welcome: 'സ്വാഗതം',
        start_quest: 'യാത്ര തുടങ്ങൂ',
        interactive_universe: 'സംവേദനാത്മക പ്രപഞ്ചം',
        discovery_hub: 'ഡിസ്കവറി ഹബ്',
        login: 'ലോഗിൻ',
        join_now: 'ചേരൂ',
        dashboard: 'ഡാഷ്‌ബോർഡ്',
        admin: 'അഡ്മിൻ',
        logout: 'പുറത്തിറങ്ങുക'
    },
    ta: {
        welcome: 'வரவேற்பு',
        start_quest: 'பயணத்தைத் தொடங்கு',
        interactive_universe: 'ஊடாடும் பிரபஞ்சம்',
        discovery_hub: 'டிஸ்கவரி ஹப்',
        login: 'உள்நுழை',
        join_now: 'இணைந்திடு',
        dashboard: 'டாஷ்போர்டு',
        admin: 'நிர்வாகி',
        logout: 'வெளியேறு'
    }
};

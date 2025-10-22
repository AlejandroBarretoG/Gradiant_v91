// tools/i18n_manager.js
(function() {
    'use strict';
    window.GradiantTools = window.GradiantTools || {};

    const translations = {
        es: {
            // ... (Claves existentes) ...
            TITLE: "Generador de Gradientes CSS v84",
            PREVIEW: "MUESTRA",
            HELP_TITLE: "Controles del Mouse:",
            // ...
            STOPS: "PARADAS",
            PRESETS: "PREAJUSTES",
            TOGGLE_TRANSPARENCY: "Mostrar/Ocular patrón de transparencia",
            
            // [NUEVO v2.1] Claves adaptadas de contour_v44
            LANGUAGE_SETTINGS: "Idioma",
            SETTINGS: "AJUSTES",
            GRADIENT_SLIDER: "SLIDER DE GRADIENTE",
            LIVE_EDITING: "Edición en Vivo",
            TARGET_SELECTOR_LABEL: "Selector de Destino",
            TARGET_SELECTOR_PLACEHOLDER: "Ej: #mi-div, .mi-clase",
            SELECT_ELEMENT: "Seleccionar Elemento",
            EXPORT_HTML: "Exportar HTML",
            CSS_OUTPUT: "CSS Resultante",
            COPY: "Copiar",
            COPIED: "¡Copiado!",
        },
        en: {
            // ... (Claves existentes) ...
            TITLE: "CSS Gradient Generator v84",
            PREVIEW: "PREVIEW",
            HELP_TITLE: "Mouse Controls:",
            // ...
            STOPS: "STOPS",
            PRESETS: "PRESETS",
            TOGGLE_TRANSPARENCY: "Show/Hide transparency pattern",

            // [NUEVO v2.1] Claves adaptadas de contour_v44
            LANGUAGE_SETTINGS: "Language",
            SETTINGS: "SETTINGS",
            GRADIENT_SLIDER: "GRADIENT SLIDER",
            LIVE_EDITING: "Live Editing",
            TARGET_SELECTOR_LABEL: "Target Selector",
            TARGET_SELECTOR_PLACEHOLDER: "E.g. #my-div, .my-class",
            SELECT_ELEMENT: "Select Element",
            EXPORT_HTML: "Export HTML",
            CSS_OUTPUT: "CSS Output",
            COPY: "Copy",
            COPIED: "Copied!",
        }
    };

    class I18nManager {
        // ... (Implementación sin cambios) ...
        constructor() {
            this.currentLang = 'es'; 
        }
        
        get(key) {
            return (translations[this.currentLang] && translations[this.currentLang][key]) || key;
        }

        setLanguage(lang) {
            if (translations[lang]) {
                this.currentLang = lang;
                document.dispatchEvent(new CustomEvent('languageChange'));
            } else {
                console.warn(`Language '${lang}' not supported.`);
            }
        }
    }

    window.GradiantTools.I18nManager = new I18nManager();
})();
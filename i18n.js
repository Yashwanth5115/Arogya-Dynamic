/**
 * i18n Engine
 * Handles runtime language switching for the UI.
 */

export class I18n {
    constructor() {
        this.translations = {};
        this.currentLang = 'en';
        this.isLoaded = false;
    }

    async init() {
        try {
            const response = await fetch('data/translations.json');
            this.translations = await response.json();
            this.isLoaded = true;
            this._bindUI();
            this.updateDOM();
            console.log("[i18n] Engine initialized");
        } catch (error) {
            console.error("[i18n] Failed to load translations:", error);
        }
    }

    setLanguage(langCode) {
        if (!this.translations[langCode]) {
            console.warn(`[i18n] Language ${langCode} not supported.`);
            return;
        }

        this.currentLang = langCode;
        this.updateDOM();
        this._updateToggleUI(langCode);
        console.log(`[i18n] Language switched to ${langCode}`);
    }

    /**
     * Get a translated string by key (e.g., 'scan.title')
     */
    t(keyPath) {
        if (!this.isLoaded) return keyPath;

        const keys = keyPath.split('.');
        let value = this.translations[this.currentLang];
        
        for (const key of keys) {
            if (value && value[key]) {
                value = value[key];
            } else {
                return keyPath; // Fallback to key if not found
            }
        }
        return value;
    }

    /**
     * Updates all DOM elements with the [data-i18n] attribute
     */
    updateDOM(container = document) {
        const elements = container.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);
            
            // Check if it's an input placeholder or standard text
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.setAttribute('placeholder', translation);
            } else {
                el.textContent = translation;
            }
        });
    }

    _bindUI() {
        const buttons = document.querySelectorAll('.lang-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.getAttribute('data-lang');
                this.setLanguage(lang);
            });
        });
        
        // Initial setup for the indicator pill
        this._updateToggleUI(this.currentLang);
    }

    _updateToggleUI(langCode) {
        const buttons = document.querySelectorAll('.lang-btn');
        const indicator = document.querySelector('.lang-indicator');
        
        if (!indicator) return;

        buttons.forEach(btn => {
            if (btn.getAttribute('data-lang') === langCode) {
                btn.classList.add('active');
                // Calculate position for the indicator
                const btnRect = btn.getBoundingClientRect();
                const containerRect = btn.parentElement.getBoundingClientRect();
                
                // Offset calculation based on relative position
                const offsetLeft = btnRect.left - containerRect.left;
                
                indicator.style.transform = `translateX(${offsetLeft - 4}px)`; // -4px for padding
                indicator.style.width = `${btnRect.width}px`;
            } else {
                btn.classList.remove('active');
            }
        });
    }
}

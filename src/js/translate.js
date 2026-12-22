
window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'hi',
        autoDisplay: false
    }, 'google_translate_element');
};

window.changeLanguage = function (lang) {
    // Save the selected language in Google's translation cookie
    const translation = lang === 'hi' ? '/en/hi' : '/en/en';

    document.cookie = `googtrans=${translation}; path=/; max-age=31536000; SameSite=Lax`;

    // Also set it for the current domain
    document.cookie = `googtrans=${translation}; path=/; domain=${location.hostname}; max-age=31536000; SameSite=Lax`;

    // Reload so Google Translate applies the selected language cleanly
    window.location.reload();
};

// Load Google Translate
const googleScript = document.createElement('script');
googleScript.src =
    'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';

document.head.appendChild(googleScript);

// Hide Google Translate toolbar
function hideTranslateToolbar() {
    const style = document.createElement('style');

    style.textContent = `
        iframe.goog-te-banner-frame,
        .goog-te-banner-frame,
        body > .skiptranslate {
            display: none !important;
            visibility: hidden !important;
            height: 0 !important;
        }

        body {
            top: 0 !important;
            position: static !important;
        }

        html {
            margin-top: 0 !important;
        }
    `;

    document.head.appendChild(style);
}

hideTranslateToolbar();
// Keep the active button highlighted after page reload
document.addEventListener('DOMContentLoaded', function () {
    const isHindi = document.cookie
        .split('; ')
        .some(cookie => cookie === 'googtrans=/en/hi');

    document.querySelectorAll('.language-switcher button')
        .forEach(button => button.classList.remove('active'));

    const activeButton = document.getElementById(
        isHindi ? 'hindiBtn' : 'englishBtn'
    );

    if (activeButton) {
        activeButton.classList.add('active');
    }
});
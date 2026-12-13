/* ============================================================
   NAUTACARE — main.js
   Lógica Bootstrap + Gestor de Idiomas (Soporte RTL)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Iniciar animaciones AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, once: true });
    }

    // 2. Efecto sombra Navbar al hacer scroll
    const mainNav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) mainNav.classList.add('scrolled', 'shadow');
        else mainNav.classList.remove('scrolled', 'shadow');
    });

    // 3. Formulario de Contacto (Simulación)
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Enviando...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Enviado con éxito';
                btn.classList.replace('btn-primary-custom', 'btn-success');
                form.reset();
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.replace('btn-success', 'btn-primary-custom');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 4. SISTEMA DE IDIOMAS Y TRADUCCIONES (RTL)
    const STORAGE_KEY = 'nautacare_lang';
    const htmlTag = document.getElementById('html-tag');

    function applyTranslations(lang) {
        if (typeof translations === 'undefined' || !translations[lang]) return;
        const dict = translations[lang];

        // Cambiar textos en DOM
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });

        // Actualizar el botón del selector (texto en mayúsculas)
        const currentLangEl = document.getElementById('currentLang');
        if (currentLangEl) currentLangEl.textContent = lang.toUpperCase();

        // Configuración de metadatos (Soporte RTL para Árabe)
        htmlTag.setAttribute('lang', lang);
        if (lang === 'ar') {
            htmlTag.setAttribute('dir', 'rtl');
            document.body.classList.add('lang-ar');
        } else {
            htmlTag.setAttribute('dir', 'ltr');
            document.body.classList.remove('lang-ar');
        }

        // Guardar preferencia
        localStorage.setItem(STORAGE_KEY, lang);
    }

    // Escuchadores de eventos para los botones de idioma
    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.addEventListener('click', function (e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            applyTranslations(lang);
        });
    });

    // Cargar Idioma Inicial
    const savedLang = localStorage.getItem(STORAGE_KEY) || 'es';
    applyTranslations(savedLang);

});
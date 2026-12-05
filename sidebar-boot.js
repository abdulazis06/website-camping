// sidebar-boot.js - Synchronous pre-paint boot to eliminate FOUC & page-switch flicker
(function () {
    const html = document.documentElement;
    html.classList.add('gs-boot');

    try {
        if (localStorage.getItem('gs_sidebar_expanded') === 'true') {
            html.classList.add('gs-boot-expanded');
        }
        sessionStorage.removeItem('gs_transitioning');
    } catch (e) {}

    const bootStyle = document.createElement('style');
    bootStyle.id = 'gs-boot-style';
    bootStyle.textContent = `
        html.gs-boot {
            background-color: #0e1a15 !important;
        }
        html.gs-boot body {
            background-color: transparent !important;
        }
        html.gs-boot body::before {
            content: "";
            position: fixed;
            inset: 0;
            z-index: -1;
            pointer-events: none;
            background-image:
                linear-gradient(160deg, rgba(13, 28, 22, 0.54) 0%, rgba(15, 28, 23, 0.60) 55%, rgba(11, 20, 17, 0.68) 100%),
                url('https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1920&q=85');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
        }
        html.gs-boot body > nav {
            display: none !important;
        }
        @media (min-width: 768px) {
            html.gs-boot body {
                padding-left: 92px;
            }
            html.gs-boot body > header,
            html.gs-boot body > footer {
                margin-left: -92px;
                padding-left: 92px !important;
            }
        }
        @media print {
            html.gs-boot body { padding-left: 0 !important; background-color: #fff !important; }
            html.gs-boot body::before { display: none !important; }
        }
    `;
    document.head.appendChild(bootStyle);
})();

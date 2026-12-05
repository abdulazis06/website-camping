// sidebar.js - EcoCamp Navigation Sidebar (Unslopped Warm Dark + Native <dialog> Search)

(function () {
    const STYLE_ID = 'ecocamp-glassy-sidebar-v10-styles';
    if (document.getElementById(STYLE_ID)) return;

    // Prevent favicon 404 noise in console
    if (!document.querySelector('link[rel="icon"]')) {
        const link = document.createElement('link');
        link.rel = 'icon';
        link.href = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23144533" stroke-width="1.75"><path d="M3 20h18L12 4 3 20z"/><path d="M9 20l3-6 3 6"/></svg>');
        document.head.appendChild(link);
    }

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
        :root {
            --gs-collapsed-w: 68px;
            --gs-expanded-w: 268px;
            --gs-fixed-h: min(656px, calc(100vh - 28px));
            --gs-ease: cubic-bezier(0.22, 1, 0.36, 1);
        }

        html {
            background-color: #0e1a15 !important;
        }
        body.has-glassy-sidebar {
            background-color: transparent !important;
        }
        body.has-glassy-sidebar::before {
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

        @media (min-width: 768px) {
            body.has-glassy-sidebar {
                padding-left: 92px;
            }
            body.has-glassy-sidebar > header,
            body.has-glassy-sidebar > footer {
                margin-left: -92px;
                padding-left: 92px !important;
            }
        }

        html.gs-page-leaving body > main,
        html.gs-page-leaving body > header,
        html.gs-page-leaving body > section,
        html.gs-page-leaving body > footer,
        html.gs-page-leaving body > div:not(#gs-mobile-backdrop) {
            opacity: 0 !important;
            transition: opacity 0.13s ease-in !important;
        }

        body.has-glassy-sidebar > nav {
            display: none !important;
        }
        body.has-glassy-sidebar main {
            padding-top: 2rem !important;
        }
        @media (max-width: 767px) {
            body.has-glassy-sidebar main {
                padding-top: 4.5rem !important;
            }
        }
        body.has-glassy-sidebar header {
            padding-top: 0 !important;
        }

        /* Sidebar Shell (VisionOS Frosted Glass Surface + Specular Rim) */
        #gs-sidebar, #gs-sidebar * {
            box-sizing: border-box;
        }

        #gs-sidebar {
            position: fixed;
            top: 50%;
            left: 14px;
            transform: translateY(-50%);
            z-index: 90;
            width: var(--gs-collapsed-w);
            height: min(656px, calc(100vh - 28px));
            border-radius: 24px;
            display: flex;
            flex-direction: column;
            overflow: visible;
            background: rgba(16, 26, 21, 0.74);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.16);
            box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.48);
            view-transition-name: ec-sidebar;
            transition:
                width 0.32s var(--gs-ease),
                border-radius 0.32s var(--gs-ease),
                transform 0.32s var(--gs-ease);
            font-family: var(--ec-font-sans, ui-sans-serif, system-ui, -apple-system, sans-serif);
            user-select: none;
        }

        #gs-sidebar.expanded {
            width: var(--gs-expanded-w);
            border-radius: 20px;
            background: rgba(16, 26, 21, 0.82);
            box-shadow: 12px 0 40px -8px rgba(0, 0, 0, 0.52);
        }

        @media (max-width: 767px) {
            #gs-sidebar {
                top: 14px;
                bottom: 14px;
                height: auto;
                transform: translateX(calc(-100% - 36px));
            }
            #gs-sidebar.mobile-open {
                transform: translateX(0);
                width: var(--gs-expanded-w);
                border-radius: 18px;
            }
        }

        /* Toggle Button on Top-Right Rim */
        #gs-toggle-btn {
            position: absolute;
            top: 20px;
            right: -14px;
            z-index: 95;
            width: 28px;
            height: 28px;
            border-radius: 9999px;
            border: 1px solid rgba(255, 255, 255, 0.85);
            background-color: rgba(255, 255, 255, 0.82);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            color: #141c19;
            box-shadow: 0 4px 14px rgba(17, 36, 28, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background-color 0.16s var(--gs-ease), border-color 0.16s var(--gs-ease), transform 0.12s var(--gs-ease);
            padding: 0;
        }
        #gs-toggle-btn:hover {
            background-color: rgba(255, 255, 255, 0.96);
            border-color: #ffffff;
        }
        #gs-toggle-btn:active {
            transform: scale(0.96);
        }
        #gs-toggle-btn svg {
            width: 14px;
            height: 14px;
            transition: transform 0.28s var(--gs-ease);
        }
        #gs-sidebar.expanded #gs-toggle-btn svg,
        #gs-sidebar.mobile-open #gs-toggle-btn svg {
            transform: rotate(180deg);
        }

        .gs-main-pane {
            flex: 1;
            min-height: 0;
            display: flex;
            flex-direction: column;
            padding: 16px 12px;
            overflow-y: auto;
            overflow-x: visible;
            scrollbar-width: none;
        }
        .gs-main-pane::-webkit-scrollbar { display: none; }

        #gs-sidebar.expanded .gs-main-pane,
        #gs-sidebar.mobile-open .gs-main-pane {
            padding: 16px 14px;
            overflow-x: hidden;
        }

        /* Header Brand Row */
        .gs-brand-row {
            display: flex;
            align-items: center;
            height: 40px;
            margin-bottom: 12px;
            text-decoration: none;
            flex-shrink: 0;
        }
        .gs-brand-icon {
            width: 40px;
            height: 40px;
            margin: 0 auto;
            border-radius: 10px;
            background: #144533;
            border: 1px solid #0e3426;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fbbf24;
            flex-shrink: 0;
            transition: margin 0.3s var(--gs-ease), background-color 0.16s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-brand-icon,
        #gs-sidebar.mobile-open .gs-brand-icon {
            margin: 0 10px 0 0;
        }
        .gs-brand-row:hover .gs-brand-icon {
            background: #0e3426;
        }
        .gs-brand-text {
            overflow: hidden;
            white-space: nowrap;
            max-width: 0;
            opacity: 0;
            transition: max-width 0.3s var(--gs-ease), opacity 0.2s var(--gs-ease);
            line-height: 1.2;
        }
        #gs-sidebar.expanded .gs-brand-text,
        #gs-sidebar.mobile-open .gs-brand-text {
            max-width: 180px;
            opacity: 1;
        }
        .gs-brand-title {
            color: #ffffff;
            font-weight: 700;
            font-size: 15px;
            text-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        }
        .gs-brand-sub {
            color: rgba(255, 255, 255, 0.78);
            font-size: 11px;
        }

        /* Search Bar */
        .gs-search-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 36px;
            margin: 0 auto 2px;
            padding: 0;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.10);
            border: 1px solid rgba(255, 255, 255, 0.16);
            color: #ffffff;
            font-size: 13px;
            cursor: pointer;
            flex-shrink: 0;
            transition:
                width 0.3s var(--gs-ease),
                padding 0.3s var(--gs-ease),
                background-color 0.16s var(--gs-ease),
                color 0.16s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-search-btn,
        #gs-sidebar.mobile-open .gs-search-btn {
            width: 100%;
            justify-content: space-between;
            padding: 0 10px;
        }
        .gs-search-btn:hover {
            background: rgba(255, 255, 255, 0.28);
            color: #ffffff;
        }
        .gs-search-left {
            display: flex;
            align-items: center;
            min-width: 0;
        }
        .gs-search-btn svg {
            width: 16px;
            height: 16px;
            color: #ffffff;
            flex-shrink: 0;
        }
        .gs-search-label {
            max-width: 0;
            opacity: 0;
            overflow: hidden;
            white-space: nowrap;
            margin-left: 0;
            transition: max-width 0.28s var(--gs-ease), opacity 0.2s var(--gs-ease), margin-left 0.28s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-search-label,
        #gs-sidebar.mobile-open .gs-search-label {
            max-width: 130px;
            opacity: 1;
            margin-left: 8px;
        }
        .gs-kbd {
            max-width: 0;
            opacity: 0;
            overflow: hidden;
            padding: 0;
            border-radius: 5px;
            background: #ffffff;
            border: 1px solid rgba(20, 34, 28, 0.12);
            color: #66756e;
            font-family: var(--ec-font-mono, ui-monospace, monospace);
            font-size: 10px;
            transition: max-width 0.25s var(--gs-ease), opacity 0.2s var(--gs-ease), padding 0.25s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-kbd,
        #gs-sidebar.mobile-open .gs-kbd {
            max-width: 44px;
            opacity: 1;
            padding: 2px 6px;
        }

        .gs-divider {
            height: 1px;
            background: rgba(255, 255, 255, 0.24);
            margin: 10px 4px;
            flex-shrink: 0;
        }

        /* Section Title */
        .gs-sec-title {
            font-size: 12px;
            font-weight: 600;
            color: rgba(255, 255, 255, 0.76);
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
            padding: 0 10px;
            white-space: nowrap;
            overflow: hidden;
            height: 0;
            opacity: 0;
            margin-bottom: 0;
            transition: height 0.25s var(--gs-ease), opacity 0.2s var(--gs-ease), margin-bottom 0.25s var(--gs-ease);
            flex-shrink: 0;
        }
        #gs-sidebar.expanded .gs-sec-title,
        #gs-sidebar.mobile-open .gs-sec-title {
            height: 16px;
            opacity: 1;
            margin-bottom: 8px;
        }

        /* Nav Groups & Sliding Pill */
        .gs-nav-group {
            position: relative;
            display: flex;
            flex-direction: column;
            gap: 4px;
            flex-shrink: 0;
        }

        #gs-active-pill {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            width: 40px;
            height: 36px;
            border-radius: 10px;
            background: #144533;
            border: 1px solid rgba(255, 255, 255, 0.22);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
            pointer-events: none;
            z-index: 0;
            opacity: 0;
            transition:
                top 0.28s var(--gs-ease),
                left 0.28s var(--gs-ease),
                transform 0.28s var(--gs-ease),
                width 0.28s var(--gs-ease),
                opacity 0.18s var(--gs-ease);
        }
        #gs-sidebar.expanded #gs-active-pill,
        #gs-sidebar.mobile-open #gs-active-pill {
            left: 0;
            transform: translateX(0);
            width: 100%;
        }

        /* Nav Item */
        .gs-nav-item {
            position: relative;
            z-index: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 36px;
            margin: 0 auto;
            padding: 0;
            border-radius: 9999px;
            color: rgba(255, 255, 255, 0.90);
            text-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
            font-size: 13.5px;
            font-weight: 500;
            cursor: pointer;
            text-decoration: none;
            flex-shrink: 0;
            transition:
                width 0.28s var(--gs-ease),
                padding 0.28s var(--gs-ease),
                color 0.16s var(--gs-ease),
                background-color 0.16s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-nav-item,
        #gs-sidebar.mobile-open .gs-nav-item {
            justify-content: flex-start;
            width: 100%;
            padding: 0 10px;
            margin: 0;
            border-radius: 12px;
        }
        .gs-nav-item svg {
            width: 17px;
            height: 17px;
            flex-shrink: 0;
            color: rgba(255, 255, 255, 0.90);
            filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.4));
            transition: color 0.16s var(--gs-ease);
        }
        .gs-nav-item:hover {
            background: rgba(255, 255, 255, 0.12);
            color: #ffffff;
        }
        .gs-nav-item:hover svg {
            color: #ffffff;
        }

        #gs-primary-nav .gs-nav-item.active {
            background: transparent;
            color: #ffffff;
            font-weight: 600;
        }
        #gs-primary-nav .gs-nav-item.active svg {
            color: #fbbf24;
        }
        #gs-primary-nav .gs-nav-item.active:hover {
            background: transparent;
            color: #ffffff;
        }

        /* Category / Sub-section active state */
        .gs-cat-item.active,
        .gs-cat-item.active:hover {
            background: #e9f0eb;
            color: #144533;
            font-weight: 600;
            box-shadow: inset 0 0 0 1px rgba(20, 69, 51, 0.25);
        }
        .gs-cat-item.active svg {
            color: #144533;
        }

        .gs-item-label {
            max-width: 0;
            opacity: 0;
            overflow: hidden;
            white-space: nowrap;
            margin-left: 0;
            flex: 0 1 auto;
            transition: max-width 0.28s var(--gs-ease), opacity 0.2s var(--gs-ease), margin-left 0.28s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-item-label,
        #gs-sidebar.mobile-open .gs-item-label {
            max-width: 150px;
            opacity: 1;
            margin-left: 10px;
            flex: 1 1 auto;
        }

        .gs-item-badge {
            max-width: 0;
            opacity: 0;
            overflow: hidden;
            padding: 0;
            border-radius: 6px;
            font-size: 11px;
            font-family: var(--ec-font-mono, ui-monospace, monospace);
            font-variant-numeric: tabular-nums;
            line-height: 1.4;
            flex-shrink: 0;
            transition: max-width 0.24s var(--gs-ease), opacity 0.18s var(--gs-ease), padding 0.24s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-item-badge,
        #gs-sidebar.mobile-open .gs-item-badge {
            max-width: 40px;
            opacity: 1;
            padding: 1px 6px;
        }
        .gs-badge-amber { background: #fef3c7; color: #92400e; font-weight: 600; }
        .gs-badge-subtle { background: rgba(255, 255, 255, 0.22); color: #ffffff; }
        #gs-primary-nav .gs-nav-item.active .gs-badge-subtle { background: rgba(255, 255, 255, 0.24); color: #ffffff; }
        .gs-badge-count { color: rgba(255, 255, 255, 0.80); font-size: 11px; }

        .gs-collapsed-dot {
            position: absolute;
            top: 6px;
            right: 6px;
            width: 7px;
            height: 7px;
            border-radius: 9999px;
            background: #d97706;
            border: 1.5px solid #ffffff;
            transition: opacity 0.16s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-collapsed-dot,
        #gs-sidebar.mobile-open .gs-collapsed-dot {
            opacity: 0;
        }

        .gs-spacer {
            flex: 1 1 auto;
            min-height: 8px;
        }

        /* Contextual Bottom Card */
        .gs-context-wrap {
            overflow: hidden;
            max-height: 0;
            opacity: 0;
            margin-bottom: 0;
            transition: max-height 0.28s var(--gs-ease), opacity 0.2s var(--gs-ease), margin-bottom 0.28s var(--gs-ease);
            flex-shrink: 0;
        }
        #gs-sidebar.expanded .gs-context-wrap,
        #gs-sidebar.mobile-open .gs-context-wrap {
            max-height: 120px;
            opacity: 1;
            margin-bottom: 12px;
        }
        .gs-context-card {
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 12px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.14);
        }
        .gs-context-card.is-draft {
            background: rgba(245, 158, 11, 0.18);
            border-color: rgba(253, 230, 138, 0.4);
        }
        .gs-context-kicker {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 11px;
            font-weight: 600;
            color: rgba(255, 255, 255, 0.85);
        }
        .gs-context-card.is-draft .gs-context-kicker { color: #fde68a; }
        .gs-context-title {
            font-size: 13px;
            font-weight: 600;
            color: #ffffff;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .gs-context-sub {
            font-size: 11.5px;
            color: rgba(255, 255, 255, 0.78);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            font-variant-numeric: tabular-nums;
        }
        .gs-context-btn {
            display: block;
            width: 100%;
            padding: 7px 10px;
            border-radius: 8px;
            background: #144533;
            color: #f9fbfa;
            font-size: 12px;
            font-weight: 600;
            text-align: center;
            text-decoration: none;
            border: none;
            cursor: pointer;
            transition: background-color 0.15s var(--gs-ease), transform 0.12s var(--gs-ease);
        }
        .gs-context-btn:hover { background: #0e3426; }
        .gs-context-btn:active { transform: scale(0.98); }

        /* Profile Footer */
        .gs-profile-row {
            display: flex;
            align-items: center;
            height: 44px;
            flex-shrink: 0;
            gap: 4px;
        }
        .gs-profile-link {
            display: flex;
            align-items: center;
            flex: 1;
            min-width: 0;
            height: 40px;
            padding: 2px;
            border-radius: 10px;
            text-decoration: none;
            transition: background-color 0.15s var(--gs-ease);
        }
        .gs-profile-link:hover {
            background: #f0f4f1;
        }
        .gs-profile-link.active {
            background: #e9f0eb;
            box-shadow: inset 0 0 0 1px rgba(20, 69, 51, 0.25);
        }
        .gs-avatar {
            width: 36px;
            height: 36px;
            margin: 0 auto;
            border-radius: 10px;
            background: #eaf0ec;
            color: #144533;
            font-weight: 700;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            border: 1px solid rgba(20, 69, 51, 0.18);
            transition: margin 0.28s var(--gs-ease), border-color 0.15s var(--gs-ease), color 0.15s var(--gs-ease);
        }
        .gs-profile-link.active .gs-avatar {
            background: #144533;
            border-color: #144533;
            color: #ffffff;
        }
        #gs-sidebar.expanded .gs-avatar,
        #gs-sidebar.mobile-open .gs-avatar {
            margin: 0 10px 0 0;
        }
        .gs-profile-link:hover .gs-avatar { border-color: rgba(20, 69, 51, 0.4); }
        .gs-profile-meta {
            flex: 1;
            min-width: 0;
            max-width: 0;
            opacity: 0;
            overflow: hidden;
            white-space: nowrap;
            line-height: 1.25;
            transition: max-width 0.28s var(--gs-ease), opacity 0.2s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-profile-meta,
        #gs-sidebar.mobile-open .gs-profile-meta {
            max-width: 140px;
            opacity: 1;
        }
        .gs-profile-name {
            color: #ffffff;
            font-size: 12.5px;
            font-weight: 600;
            overflow: hidden;
            text-overflow: ellipsis;
            text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
        }
        .gs-profile-role {
            color: rgba(255, 255, 255, 0.76);
            font-size: 11px;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .gs-logout-btn {
            width: 0;
            opacity: 0;
            overflow: hidden;
            height: 28px;
            border-radius: 8px;
            border: none;
            background: transparent;
            color: #66756e;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            padding: 0;
            transition: width 0.24s var(--gs-ease), opacity 0.18s var(--gs-ease), background-color 0.15s var(--gs-ease), color 0.15s var(--gs-ease);
        }
        #gs-sidebar.expanded .gs-logout-btn,
        #gs-sidebar.mobile-open .gs-logout-btn {
            width: 28px;
            opacity: 1;
        }
        .gs-logout-btn:hover {
            background: #fef2f2;
            color: #b91c1c;
        }
        .gs-logout-btn svg { width: 16px; height: 16px; flex-shrink: 0; }

        /* Collapsed Hover Tooltips */
        @media (min-width: 768px) {
            #gs-sidebar:not(.expanded) [data-tooltip] {
                position: relative;
            }
            #gs-sidebar:not(.expanded) [data-tooltip]::after {
                content: attr(data-tooltip);
                position: absolute;
                left: calc(100% + 12px);
                top: 50%;
                transform: translateY(-50%) translateX(-4px);
                padding: 6px 10px;
                border-radius: 8px;
                background: #141c19;
                border: 1px solid rgba(255, 255, 255, 0.12);
                color: #f9fbfa;
                font-size: 12px;
                font-weight: 500;
                white-space: nowrap;
                box-shadow: 0 8px 20px rgba(17, 36, 28, 0.18);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.16s var(--gs-ease), transform 0.18s var(--gs-ease);
                z-index: 100;
            }
            #gs-sidebar:not(.expanded) [data-tooltip]:hover::after {
                opacity: 1;
                transform: translateY(-50%) translateX(0);
            }
        }

        /* Mobile trigger & backdrop */
        #gs-mobile-trigger {
            position: fixed;
            top: 14px;
            left: 14px;
            z-index: 85;
            width: 40px;
            height: 40px;
            border-radius: 10px;
            background: #ffffff;
            border: 1px solid rgba(20, 34, 28, 0.14);
            color: #141c19;
            box-shadow: 0 2px 10px rgba(17, 36, 28, 0.1);
            display: none;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }
        #gs-mobile-trigger svg { width: 18px; height: 18px; }
        @media (max-width: 767px) {
            #gs-mobile-trigger { display: flex; }
        }

        #gs-mobile-backdrop {
            position: fixed;
            inset: 0;
            z-index: 88;
            background: rgba(17, 28, 24, 0.45);
            backdrop-filter: blur(2px);
            display: none;
        }
        #gs-mobile-backdrop.open { display: block; }

        /* Native <dialog> Quick Search Modal (VisionOS Frosted Glass) */
        #gs-search-modal {
            margin: 10vh auto auto;
            padding: 0;
            width: min(560px, calc(100vw - 32px));
            border-radius: 22px;
            background: linear-gradient(
                145deg,
                rgba(255, 255, 255, 0.78) 0%,
                rgba(255, 255, 255, 0.62) 100%
            );
            backdrop-filter: blur(36px) saturate(180%);
            -webkit-backdrop-filter: blur(36px) saturate(180%);
            border: 1px solid rgba(255, 255, 255, 0.82);
            box-shadow: 0 28px 64px rgba(17, 36, 28, 0.24), inset 0 1.5px 1px rgba(255, 255, 255, 0.95);
            color: #141c19;
            font-family: var(--ec-font-sans, ui-sans-serif, system-ui, sans-serif);
            overflow: hidden;
        }
        #gs-search-modal:modal {
            overscroll-behavior: contain;
        }
        #gs-search-modal::backdrop {
            overflow: hidden;
            overscroll-behavior: contain;
            background: rgba(17, 28, 24, 0.45);
            backdrop-filter: blur(4px);
        }
        .gs-modal-head {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 14px 16px;
            border-bottom: 1px solid rgba(20, 34, 28, 0.08);
        }
        .gs-modal-head svg { width: 18px; height: 18px; color: #66756e; flex-shrink: 0; }
        #gs-modal-input {
            width: 100%;
            background: transparent;
            border: none;
            color: #141c19;
            font-size: 14px;
            outline: none;
        }
        #gs-modal-input::placeholder { color: #66756e; }
        #gs-modal-close {
            padding: 4px 8px;
            border-radius: 6px;
            background: #f2f5f3;
            border: 1px solid rgba(20, 34, 28, 0.1);
            color: #43514a;
            font-family: var(--ec-font-mono, ui-monospace, monospace);
            font-size: 11px;
            cursor: pointer;
        }
        #gs-modal-close:hover { color: #141c19; background: #e6ece8; }
        #gs-modal-results {
            max-height: 340px;
            overflow-y: auto;
            padding: 8px 10px 12px;
        }
        .gs-res-group {
            padding: 8px 8px 4px;
            font-size: 12px;
            font-weight: 600;
            color: #66756e;
        }
        .gs-res-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 8px 10px;
            border-radius: 10px;
            text-decoration: none;
            transition: background-color 0.14s var(--gs-ease);
        }
        .gs-res-row:hover { background: #f2f5f3; }
        .gs-res-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .gs-res-img { width: 40px; height: 40px; border-radius: 8px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(20, 34, 28, 0.08); }
        .gs-res-icon { width: 38px; height: 38px; border-radius: 8px; background: #eaf0ec; color: #144533; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .gs-res-title { font-size: 13.5px; font-weight: 600; color: #141c19; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .gs-res-sub { font-size: 12px; color: #66756e; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .gs-res-price { font-size: 12px; font-weight: 600; font-family: var(--ec-font-mono, ui-monospace, monospace); font-variant-numeric: tabular-nums; color: #144533; flex-shrink: 0; }

        @media print {
            #gs-sidebar, #gs-mobile-trigger, #gs-mobile-backdrop, #gs-search-modal {
                display: none !important;
            }
            body.has-glassy-sidebar {
                padding-left: 0 !important;
                background-color: white !important;
            }
        }
    `;
    document.head.appendChild(style);

    function getCurrentPage() {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        return path.toLowerCase();
    }

    function getInitials(name) {
        if (!name) return 'EC';
        const parts = name.trim().split(/\s+/);
        if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
        return name.slice(0, 2).toUpperCase();
    }

    function getTodayISO() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    function navigateSmoothly(href, currentNavEl) {
        if (!href) return;
        if (currentNavEl) {
            sessionStorage.setItem('gs_prev_pill_top', String(currentNavEl.offsetTop));
        }
        window.location.href = href;
    }

    function initGlassySidebar() {
        if (document.getElementById('gs-sidebar')) return;

        document.body.classList.add('has-glassy-sidebar');

        const currentPage = getCurrentPage();
        const urlParams = new URLSearchParams(window.location.search);
        const activeCatParam = urlParams.get('category') || '';

        const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
        const allCampsites = JSON.parse(localStorage.getItem('campsites') || '[]');
        const campsites = allCampsites.filter(c => !c.approvalStatus || c.approvalStatus === 'approved');
        const gearRentals = JSON.parse(localStorage.getItem('gear_rentals') || '[]');
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        const pendingBooking = JSON.parse(localStorage.getItem('pendingBooking') || 'null');

        const isAdmin = user && user.role === 'admin';
        const isOwner = user && user.role === 'owner';
        const isCamper = user && user.role === 'user';

        const pendingSpotsCount = allCampsites.filter(c => c.approvalStatus === 'pending').length;
        const ownerSpots = isOwner ? allCampsites.filter(c => Number(c.ownerId) === Number(user.id)) : [];
        const ownerSpotIds = new Set(ownerSpots.map(s => Number(s.id)));
        const ownerAllBookings = isOwner
            ? bookings.filter(b => ownerSpotIds.has(Number(b.campsiteId)) || Number(b.ownerId) === Number(user.id))
            : [];
        const ownerOngoingBookings = ownerAllBookings.filter(b =>
            typeof getBookingState === 'function' ? getBookingState(b).key === 'ongoing' : b.status !== 'Canceled'
        );
        const ownerValidBookings = ownerAllBookings.filter(b => b.status !== 'Canceled');
        const ownerNetRevenue = ownerValidBookings.reduce((sum, b) => {
            if (typeof getBookingRevenueBreakdown === 'function') return sum + getBookingRevenueBreakdown(b).ownerNet;
            return sum + Math.max(0, (b.total || 0) - (b.adminFee ?? 5000));
        }, 0);
        const ownerReviewsCount = isOwner
            ? (JSON.parse(localStorage.getItem('ec_reviews') || '[]')).filter(r => ownerSpotIds.has(Number(r.campsiteId))).length
            : 0;

        const userBookings = isCamper
            ? bookings.filter(b => {
                if (b.userId !== user.id && b.userName !== user.name) return false;
                if (typeof getBookingState === 'function') {
                    return getBookingState(b).key === 'ongoing';
                }
                return b.status !== 'Canceled';
            })
            : [];
        const allActiveBookings = bookings.filter(b => b.status !== 'Canceled');
        const platformFeeRevenue = allActiveBookings.reduce((sum, b) => {
            if (typeof getBookingRevenueBreakdown === 'function') return sum + getBookingRevenueBreakdown(b).platformFee;
            return sum + (b.adminFee ?? 5000);
        }, 0);

        const pitchCount = campsites.filter(c => c.category === 'pitch').length;
        const glampingCount = campsites.filter(c => c.category === 'glamping').length;
        const campervanCount = campsites.filter(c => c.category === 'campervan').length;

        const savedExpanded = localStorage.getItem('gs_sidebar_expanded') === 'true';
        if (savedExpanded && window.innerWidth >= 768) {
            document.body.classList.add('gs-is-expanded');
        }

        const navItems = [
            {
                id: 'home',
                label: 'Beranda',
                href: 'index.html',
                active: currentPage === 'index.html' || currentPage === '',
                icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`
            },
            {
                id: 'campsites',
                label: 'Katalog spot',
                href: 'campsites.html',
                active: currentPage === 'campsites.html' || currentPage === 'detail.html',
                badge: campsites.length,
                badgeTone: 'subtle',
                icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
            }
        ];

        if (pendingBooking) {
            navItems.push({
                id: 'payment',
                label: 'Lanjut bayar',
                href: 'payment.html',
                active: currentPage === 'payment.html',
                badge: '1',
                badgeTone: 'amber',
                dotAlert: true,
                icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>`
            });
        }

        if (isAdmin) {
            navItems.push({
                id: 'admin',
                label: 'Panel admin',
                href: 'admin-dashboard.html',
                active: currentPage === 'admin-dashboard.html',
                badge: pendingSpotsCount > 0 ? pendingSpotsCount : (allActiveBookings.length > 0 ? allActiveBookings.length : null),
                badgeTone: 'amber',
                icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`
            });
        } else if (isOwner) {
            navItems.push({
                id: 'owner',
                label: 'Panel mitra',
                href: 'owner-dashboard.html',
                active: currentPage === 'owner-dashboard.html',
                badge: ownerOngoingBookings.length > 0 ? ownerOngoingBookings.length : null,
                badgeTone: 'amber',
                icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M4 10h16v11H4V10zm2-6h12l2 6H4l2-6z"/></svg>`
            });
        } else if (isCamper) {
            navItems.push({
                id: 'bookings',
                label: 'Pesanan saya',
                href: 'user-dashboard.html',
                active: currentPage === 'user-dashboard.html',
                badge: userBookings.length > 0 ? userBookings.length : null,
                badgeTone: 'amber',
                icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`
            });
        } else {
            navItems.push({
                id: 'login',
                label: 'Masuk / Daftar',
                href: 'login.html',
                active: currentPage === 'login.html',
                icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/></svg>`
            });
        }

        const middleSectionTitle = isAdmin ? 'Platform admin' : (isOwner ? 'Operasional mitra' : 'Tipe akomodasi');
        const middleLinks = isAdmin
            ? [
                {
                    label: 'Antrean approval',
                    href: 'admin-dashboard.html#approval-section',
                    count: pendingSpotsCount,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
                },
                {
                    label: 'Transaksi global',
                    href: 'admin-dashboard.html#bookings-section',
                    count: allActiveBookings.length,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>`
                },
                {
                    label: 'Direktori spot',
                    href: 'admin-dashboard.html#spots-section',
                    count: allCampsites.length,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>`
                }
            ]
            : isOwner
            ? [
                {
                    label: 'Tamu & check-in',
                    href: 'owner-dashboard.html#bookings-section',
                    count: ownerOngoingBookings.length,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2m-6 9l2 2 4-4"/></svg>`
                },
                {
                    label: 'Lokasi saya',
                    href: 'owner-dashboard.html#spots-section',
                    count: ownerSpots.length,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`
                },
                {
                    label: 'Ajukan lokasi',
                    href: 'owner-dashboard.html#spot-form-card',
                    count: '+',
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
                },
                {
                    label: 'Ulasan tamu',
                    href: 'owner-dashboard.html#reviews-section',
                    count: ownerReviewsCount,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>`
                }
            ]
            : [
                {
                    label: 'Kavling tenda',
                    cat: 'pitch',
                    href: 'campsites.html?category=pitch',
                    count: pitchCount,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 20h18L12 4 3 20z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16M9 20l3-6 3 6"/></svg>`
                },
                {
                    label: 'Glamping',
                    cat: 'glamping',
                    href: 'campsites.html?category=glamping',
                    count: glampingCount,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.9 4.2L18 9l-4.1 1.8L12 15l-1.9-4.2L6 9l4.1-1.8L12 3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 19h14"/></svg>`
                },
                {
                    label: 'Campervan',
                    cat: 'campervan',
                    href: 'campsites.html?category=campervan',
                    count: campervanCount,
                    icon: `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16V9a3 3 0 013-3h9l4 4v6h-2m-4 0H9m-5 0H2m5 0a2 2 0 104 0 2 2 0 00-4 0zm9 0a2 2 0 104 0 2 2 0 00-4 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h4v3H8z"/></svg>`
                }
            ];

        // Bottom Contextual Card
        let contextCardHtml = '';
        if (pendingBooking) {
            const draftTotal = (pendingBooking.subtotalCampsite || 0) + (pendingBooking.subtotalAddOns || 0) + 5000;
            contextCardHtml = `
                <div class="gs-context-wrap">
                    <div class="gs-context-card is-draft">
                        <div class="gs-context-kicker"><span>Draft checkout</span><span>●</span></div>
                        <div>
                            <div class="gs-context-title">${pendingBooking.campsite}</div>
                            <div class="gs-context-sub">${pendingBooking.nights} mlm · ${typeof formatIDR === 'function' ? formatIDR(draftTotal) : draftTotal}</div>
                        </div>
                        <a href="payment.html" class="gs-context-btn gs-nav-link">Selesaikan bayar</a>
                    </div>
                </div>
            `;
        } else if (isAdmin) {
            contextCardHtml = `
                <div class="gs-context-wrap">
                    <div class="gs-context-card">
                        <div class="gs-context-kicker"><span>Fee platform aktif</span><span>${pendingSpotsCount > 0 ? pendingSpotsCount + ' pending' : '●'}</span></div>
                        <div style="font-size:14px;font-weight:700;color:#144533;font-variant-numeric:tabular-nums;">${typeof formatIDR === 'function' ? formatIDR(platformFeeRevenue) : platformFeeRevenue}</div>
                        <a href="admin-dashboard.html#approval-section" class="gs-context-btn gs-nav-link">${pendingSpotsCount > 0 ? `Review ${pendingSpotsCount} pengajuan` : 'Pusat kontrol admin'}</a>
                    </div>
                </div>
            `;
        } else if (isOwner) {
            contextCardHtml = `
                <div class="gs-context-wrap">
                    <div class="gs-context-card">
                        <div class="gs-context-kicker"><span>Pendapatan bersih</span><span>${ownerSpots.length} spot</span></div>
                        <div style="font-size:14px;font-weight:700;color:#15803d;font-variant-numeric:tabular-nums;">${typeof formatIDR === 'function' ? formatIDR(ownerNetRevenue) : ownerNetRevenue}</div>
                        <a href="owner-dashboard.html" class="gs-context-btn gs-nav-link">Kelola lokasi & tamu</a>
                    </div>
                </div>
            `;
        } else if (isCamper && userBookings.length > 0) {
            const nextTrip = userBookings[0];
            contextCardHtml = `
                <div class="gs-context-wrap">
                    <div class="gs-context-card">
                        <div class="gs-context-kicker">
                            <span>Booking aktif</span>
                            <span style="font-family:var(--ec-font-mono, monospace);color:#b45309;">${nextTrip.bookingCode || 'ECO'}</span>
                        </div>
                        <div>
                            <div class="gs-context-title">${nextTrip.campsite}</div>
                            <div class="gs-context-sub">${nextTrip.checkIn} (${typeof getBookingNights === 'function' ? getBookingNights(nextTrip) : (nextTrip.nights || 1)} mlm)</div>
                        </div>
                        <button type="button" id="gs-open-active-receipt" class="gs-context-btn">Buka struk digital</button>
                    </div>
                </div>
            `;
        } else {
            contextCardHtml = `
                <div class="gs-context-wrap">
                    <div class="gs-context-card">
                        <div class="gs-context-kicker"><span>Kuota real-time</span></div>
                        <div>
                            <div class="gs-context-title tabular-nums">${campsites.length} spot & ${gearRentals.length} alat</div>
                            <div class="gs-context-sub">Cek jadwal tersedia</div>
                        </div>
                        <a href="campsites.html" class="gs-context-btn gs-nav-link">Pesan sekarang</a>
                    </div>
                </div>
            `;
        }

        const mobileTrigger = document.createElement('button');
        mobileTrigger.id = 'gs-mobile-trigger';
        mobileTrigger.type = 'button';
        mobileTrigger.setAttribute('aria-label', 'Buka menu');
        mobileTrigger.innerHTML = `<svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>`;

        const mobileBackdrop = document.createElement('div');
        mobileBackdrop.id = 'gs-mobile-backdrop';

        const sidebar = document.createElement('aside');
        sidebar.id = 'gs-sidebar';
        sidebar.setAttribute('aria-label', 'Navigasi utama');
        if (savedExpanded && window.innerWidth >= 768) {
            sidebar.classList.add('expanded');
        }

        const userName = user ? user.name : 'Tamu EcoCamp';
        const userRoleLabel = user && typeof getRoleLabel === 'function'
            ? getRoleLabel(user.role)
            : (isAdmin ? 'Platform Admin' : (isOwner ? 'Mitra Owner' : (isCamper ? 'Camper member' : 'Mode jelajah')));
        const initials = getInitials(user ? user.name : 'EC');
        const profileHref = user ? 'profile.html' : 'login.html';

        sidebar.innerHTML = `
            <button id="gs-toggle-btn" type="button" aria-label="${savedExpanded ? 'Perkecil menu' : 'Perluas menu'}" aria-expanded="${savedExpanded ? 'true' : 'false'}">
                <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </button>

            <div class="gs-main-pane">
                <a href="index.html" data-tooltip="EcoCamp beranda" class="gs-brand-row gs-nav-link">
                    <div class="gs-brand-icon">
                        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 20h18L12 4 3 20z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 20l2.5-5 2.5 5"/></svg>
                    </div>
                    <div class="gs-brand-text">
                        <div class="gs-brand-title">EcoCamp</div>
                        <div class="gs-brand-sub">${isAdmin ? 'Platform admin' : (isOwner ? 'Portal mitra' : (isCamper ? 'Area camper' : 'Reservasi lahan'))}</div>
                    </div>
                </a>

                <button id="gs-search-btn" type="button" data-tooltip="Cari (⌘K)" class="gs-search-btn">
                    <span class="gs-search-left">
                        <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                        <span class="gs-search-label">Cari</span>
                    </span>
                    <kbd class="gs-kbd">⌘K</kbd>
                </button>

                <div class="gs-divider"></div>

                <nav id="gs-primary-nav" class="gs-nav-group" aria-label="Menu utama">
                    <div id="gs-active-pill"></div>
                    ${navItems.map(item => `
                        <a href="${item.href}" data-gs-nav="${item.id}" data-tooltip="${item.label}" class="gs-nav-item ${item.active ? 'active' : ''}">
                            ${item.icon}
                            ${item.dotAlert ? `<span class="gs-collapsed-dot"></span>` : ''}
                            <span class="gs-item-label">${item.label}</span>
                            ${item.badge !== undefined && item.badge !== null ? `
                                <span class="gs-item-badge ${item.badgeTone === 'amber' ? 'gs-badge-amber' : 'gs-badge-subtle'}">${item.badge}</span>
                            ` : ''}
                        </a>
                    `).join('')}
                </nav>

                <div class="gs-divider"></div>

                <div class="gs-sec-title">${middleSectionTitle}</div>
                <div class="gs-nav-group">
                    ${middleLinks.map(link => {
                        const isCatActive = link.cat && currentPage === 'campsites.html' && activeCatParam === link.cat;
                        return `
                            <a href="${link.href}" ${link.cat ? `data-gs-cat="${link.cat}"` : ''} data-tooltip="${link.label} (${link.count})" class="gs-nav-item gs-cat-item ${isCatActive ? 'active' : ''}">
                                <span style="display:flex;align-items:center;justify-content:center;flex-shrink:0;">${link.icon}</span>
                                <span class="gs-item-label">${link.label}</span>
                                <span class="gs-item-badge gs-badge-count">${link.count}</span>
                            </a>
                        `;
                    }).join('')}
                </div>

                <div class="gs-spacer"></div>

                <div class="gs-divider"></div>

                ${contextCardHtml}

                <div class="gs-profile-row">
                    <a href="${profileHref}" data-tooltip="${user ? `${userName} · Profil` : 'Masuk atau daftar'}" class="gs-profile-link gs-nav-link ${currentPage === 'profile.html' ? 'active' : ''}">
                        <span class="gs-avatar">${initials}</span>
                        <span class="gs-profile-meta">
                            <span class="gs-profile-name block">${userName}</span>
                            <span class="gs-profile-role block">${userRoleLabel}</span>
                        </span>
                    </a>
                    ${user ? `
                        <button type="button" onclick="logoutUser()" aria-label="Keluar akun" class="gs-logout-btn">
                            <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;

        // Native <dialog> for search modal (top-layer, focus trap, Esc, inert backdrop)
        const searchModal = document.createElement('dialog');
        searchModal.id = 'gs-search-modal';
        searchModal.setAttribute('closedby', 'any');
        searchModal.setAttribute('aria-labelledby', 'gs-modal-title');
        searchModal.innerHTML = `
            <h1 id="gs-modal-title" class="visually-hidden">Pencarian cepat EcoCamp</h1>
            <div class="gs-modal-head">
                <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <label for="gs-modal-input" class="visually-hidden">Cari spot, wilayah, alat sewa, atau kode booking</label>
                <input id="gs-modal-input" type="search" autofocus autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="Cari spot, wilayah, atau kode ECO">
                <button id="gs-modal-close" type="button" aria-label="Tutup pencarian">Esc</button>
            </div>
            <div id="gs-modal-results"></div>
        `;

        document.body.appendChild(mobileTrigger);
        document.body.appendChild(mobileBackdrop);
        document.body.appendChild(sidebar);
        document.body.appendChild(searchModal);

        // Fallback for browsers without closedby="any" (per modern-web-guidance dialog guide)
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const outside = (e, dialog) => {
                const r = dialog.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            let pressedOutside = false;
            searchModal.addEventListener('pointerdown', (e) => {
                pressedOutside = outside(e, searchModal);
            });
            searchModal.addEventListener('pointerup', (e) => {
                if (pressedOutside && outside(e, searchModal)) {
                    searchModal.close();
                }
            });
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.documentElement.classList.remove('gs-page-entering');
            });
        });

        // Sliding Active Pill Engine
        const primaryNav = document.getElementById('gs-primary-nav');
        const activePill = document.getElementById('gs-active-pill');

        function positionActivePill(animateFromPrev = false) {
            const activeItem = primaryNav.querySelector('.gs-nav-item.active');
            if (!activeItem || !activePill) return;

            const targetTop = activeItem.offsetTop;

            if (animateFromPrev) {
                const rawPrev = sessionStorage.getItem('gs_prev_pill_top');
                sessionStorage.removeItem('gs_prev_pill_top');

                if (rawPrev !== null) {
                    const prevTop = parseFloat(rawPrev);
                    if (!Number.isNaN(prevTop) && Math.abs(prevTop - targetTop) > 1) {
                        activePill.style.transition = 'none';
                        activePill.style.top = prevTop + 'px';
                        activePill.style.opacity = '1';
                        void activePill.offsetHeight;
                        activePill.style.transition = '';
                        requestAnimationFrame(() => {
                            activePill.style.top = targetTop + 'px';
                        });
                        return;
                    }
                }
            }

            activePill.style.top = targetTop + 'px';
            activePill.style.opacity = '1';
        }

        primaryNav.querySelectorAll('.gs-nav-item').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                if (link.getAttribute('data-gs-nav') === 'campsites') {
                    try { sessionStorage.removeItem('ec_last_catalog_url'); } catch (err) {}
                }
                const currentActive = primaryNav.querySelector('.gs-nav-item.active');
                navigateSmoothly(href, currentActive);
            });
        });

        sidebar.querySelectorAll('a.gs-nav-link, a.gs-cat-item:not([data-gs-cat])').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || e.metaKey || e.ctrlKey || e.shiftKey) return;
                if (href.startsWith(currentPage + '#')) return;
                e.preventDefault();
                const currentActive = primaryNav.querySelector('.gs-nav-item.active');
                navigateSmoothly(href, currentActive);
            });
        });

        requestAnimationFrame(() => positionActivePill(true));
        window.addEventListener('DOMContentLoaded', () => positionActivePill(false));

        const activeReceiptBtn = document.getElementById('gs-open-active-receipt');
        if (activeReceiptBtn && userBookings.length > 0) {
            activeReceiptBtn.addEventListener('click', () => {
                localStorage.setItem('lastReceipt', JSON.stringify(userBookings[0]));
                navigateSmoothly('receipt.html', primaryNav.querySelector('.gs-nav-item.active'));
            });
        }

        sidebar.querySelectorAll('a[data-gs-cat]').forEach(link => {
            link.addEventListener('click', (e) => {
                if (currentPage === 'campsites.html' && typeof window.setCategory === 'function') {
                    e.preventDefault();
                    const cat = link.getAttribute('data-gs-cat');
                    window.setCategory(cat);
                    sidebar.querySelectorAll('a[data-gs-cat]').forEach(a => a.classList.remove('active'));
                    link.classList.add('active');
                    if (window.innerWidth < 768) {
                        sidebar.classList.remove('mobile-open');
                        mobileBackdrop.classList.remove('open');
                    }
                } else {
                    const href = link.getAttribute('href');
                    if (!href || e.metaKey || e.ctrlKey) return;
                    e.preventDefault();
                    navigateSmoothly(href, primaryNav.querySelector('.gs-nav-item.active'));
                }
            });
        });

        const toggleBtn = document.getElementById('gs-toggle-btn');

        function setExpanded(exp) {
            if (exp) {
                sidebar.classList.add('expanded');
                document.documentElement.classList.add('gs-boot-expanded');
                if (window.innerWidth >= 768) document.body.classList.add('gs-is-expanded');
                toggleBtn.setAttribute('aria-label', 'Perkecil menu');
                toggleBtn.setAttribute('aria-expanded', 'true');
            } else {
                sidebar.classList.remove('expanded');
                document.documentElement.classList.remove('gs-boot-expanded');
                document.body.classList.remove('gs-is-expanded');
                toggleBtn.setAttribute('aria-label', 'Perluas menu');
                toggleBtn.setAttribute('aria-expanded', 'false');
            }
            localStorage.setItem('gs_sidebar_expanded', exp ? 'true' : 'false');
            setTimeout(() => positionActivePill(false), 40);
            setTimeout(() => positionActivePill(false), 240);
        }

        toggleBtn.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                sidebar.classList.remove('mobile-open');
                mobileBackdrop.classList.remove('open');
            } else {
                setExpanded(!sidebar.classList.contains('expanded'));
            }
        });

        mobileTrigger.addEventListener('click', () => {
            sidebar.classList.add('mobile-open');
            mobileBackdrop.classList.add('open');
            setTimeout(() => positionActivePill(false), 60);
        });
        mobileBackdrop.addEventListener('click', () => {
            sidebar.classList.remove('mobile-open');
            mobileBackdrop.classList.remove('open');
        });

        // Search Dialog
        const modalInput = document.getElementById('gs-modal-input');
        const modalResults = document.getElementById('gs-modal-results');

        function renderSearchResults(q) {
            const term = (q || '').toLowerCase().trim();
            const todayISO = getTodayISO();

            const campMatches = campsites.filter(c =>
                !term ||
                c.title.toLowerCase().includes(term) ||
                c.location.toLowerCase().includes(term) ||
                (c.province && c.province.toLowerCase().includes(term)) ||
                (c.city && c.city.toLowerCase().includes(term)) ||
                c.category.toLowerCase().includes(term)
            ).slice(0, 6);

            const gearMatches = term
                ? gearRentals.filter(g =>
                    g.name.toLowerCase().includes(term) ||
                    (g.desc && g.desc.toLowerCase().includes(term))
                ).slice(0, 3)
                : [];

            const bookingMatches = (user && term)
                ? (isAdmin ? bookings : (isOwner ? ownerAllBookings : bookings.filter(b => b.userId === user.id || b.userName === user.name)))
                    .filter(b =>
                        (b.bookingCode && b.bookingCode.toLowerCase().includes(term)) ||
                        (b.campsite && b.campsite.toLowerCase().includes(term))
                    ).slice(0, 2)
                : [];

            if (campMatches.length === 0 && gearMatches.length === 0 && bookingMatches.length === 0) {
                const empty = document.createElement('div');
                empty.style.cssText = 'text-align:center;padding:24px;font-size:13px;color:#66756e;';
                empty.textContent = `Tidak ditemukan hasil untuk "${q}".`;
                modalResults.replaceChildren(empty);
                return;
            }

            let html = '';

            if (campMatches.length > 0) {
                html += `<div class="gs-res-group">Lokasi camping</div>`;
                html += campMatches.map(c => {
                    const slots = typeof getRemainingSlots === 'function' ? getRemainingSlots(c.id, todayISO) : (c.capacityPerDay || 8);
                    const slotText = slots > 0
                        ? `<span style="color:#15803d;font-weight:600;">${slots} slot hari ini</span>`
                        : `<span style="color:#b91c1c;font-weight:600;">Penuh hari ini</span>`;
                    return `
                        <a href="detail.html?id=${c.id}" class="gs-res-row">
                            <div class="gs-res-left">
                                <img src="${c.image}" alt="${c.title}" loading="lazy" decoding="async" class="gs-res-img">
                                <div style="min-width:0;">
                                    <div class="gs-res-title">${c.title}</div>
                                    <div class="gs-res-sub">${c.location} · ${slotText}</div>
                                </div>
                            </div>
                            <span class="gs-res-price">${typeof formatIDR === 'function' ? formatIDR(c.price) : c.price}</span>
                        </a>
                    `;
                }).join('');
            }

            if (gearMatches.length > 0) {
                html += `<div class="gs-res-group">Perlengkapan sewa</div>`;
                html += gearMatches.map(g => `
                    <a href="campsites.html" class="gs-res-row">
                        <div class="gs-res-left">
                            <span class="gs-res-icon">${typeof getIconSvg === 'function' ? getIconSvg(g.icon, 17) : ''}</span>
                            <div style="min-width:0;">
                                <div class="gs-res-title">${g.name}</div>
                                <div class="gs-res-sub">${g.desc}</div>
                            </div>
                        </div>
                        <span class="gs-res-price">${typeof formatIDR === 'function' ? formatIDR(g.price) : g.price}/${g.unit}</span>
                    </a>
                `).join('');
            }

            if (bookingMatches.length > 0) {
                const dashHref = typeof getDashboardHref === 'function' ? getDashboardHref(user) : (isAdmin ? 'admin-dashboard.html' : 'user-dashboard.html');
                html += `<div class="gs-res-group">Transaksi</div>`;
                html += bookingMatches.map(b => `
                    <a href="${dashHref}" class="gs-res-row">
                        <div style="min-width:0;">
                            <div style="font-size:11px;font-family:var(--ec-font-mono, monospace);color:#b45309;">${b.bookingCode || b.id}</div>
                            <div class="gs-res-title">${b.campsite} (${b.checkIn})</div>
                        </div>
                        <span style="font-size:11px;font-weight:600;padding:2px 8px;border-radius:6px;background:#eaf0ec;color:#144533;border:1px solid rgba(20,69,51,0.18);">${b.status}</span>
                    </a>
                `).join('');
            }

            modalResults.innerHTML = html;
        }

        function openSearchModal() {
            modalInput.value = '';
            renderSearchResults('');
            if (!searchModal.open) {
                searchModal.showModal();
            }
            modalInput.focus();
        }

        function closeSearchModal() {
            if (searchModal.open) {
                searchModal.close();
            }
        }

        document.getElementById('gs-search-btn').addEventListener('click', openSearchModal);
        document.getElementById('gs-modal-close').addEventListener('click', closeSearchModal);
        modalInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

        document.addEventListener('keydown', (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (searchModal.open) closeSearchModal();
                else openSearchModal();
            }
        });
    }

    // Mount sidebar immediately as soon as <body> exists (before <main> paints -> zero sidebar flash!)
    if (document.body) {
        initGlassySidebar();
    } else {
        const observer = new MutationObserver(() => {
            if (document.body) {
                observer.disconnect();
                initGlassySidebar();
            }
        });
        observer.observe(document.documentElement, { childList: true });
    }
})();

(function() {
    'use strict';

    const STORAGE_KEY = 'moj_motyw_ni_config';

    const defaultConfig = {
        accentColor: '#00d2ff',
        bgColor: '#12151c',
        bgOpacity: 0.90,
        borderRadius: 6
    };

    let config = { ...defaultConfig, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };

    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function applyThemeVariables() {
        const root = document.documentElement;
        root.style.setProperty('--tm-accent', config.accentColor);
        root.style.setProperty('--tm-bg', hexToRgba(config.bgColor, config.bgOpacity));
        root.style.setProperty('--tm-bg-solid', config.bgColor);
        root.style.setProperty('--tm-radius', `${config.borderRadius}px`);
    }

    function saveConfig() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
        applyThemeVariables();
    }

    // Ustawienie zmiennych natychmiast przy starcie
    applyThemeVariables();

    function createConfigUI() {
        const openBtn = document.createElement('button');
        openBtn.id = 'tm-config-btn';
        openBtn.innerText = '🎨 Motyw';
        document.body.appendChild(openBtn);

        const panel = document.createElement('div');
        panel.id = 'tm-config-panel';
        panel.innerHTML = `
            <h3>Ustawienia Motywu</h3>
            <div class="tm-row">
                <label>Kolor akcentu:</label>
                <input type="color" id="tm-inp-accent" value="${config.accentColor}">
            </div>
            <div class="tm-row">
                <label>Kolor tła:</label>
                <input type="color" id="tm-inp-bg" value="${config.bgColor}">
            </div>
            <div class="tm-row">
                <label>Przezroczystość (<span id="tm-val-op">${config.bgOpacity}</span>):</label>
                <input type="range" id="tm-inp-op" min="0.2" max="1" step="0.05" value="${config.bgOpacity}" style="width: 100px;">
            </div>
            <div class="tm-row">
                <label>Zaokrąglenie (<span id="tm-val-rad">${config.borderRadius}</span>px):</label>
                <input type="range" id="tm-inp-rad" min="0" max="15" step="1" value="${config.borderRadius}" style="width: 100px;">
            </div>
            <div class="tm-actions">
                <button class="tm-btn" id="tm-btn-reset">Resetuj</button>
                <button class="tm-btn" id="tm-btn-close">Zamknij</button>
            </div>
        `;
        document.body.appendChild(panel);

        openBtn.addEventListener('click', () => {
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        });

        document.getElementById('tm-btn-close').addEventListener('click', () => {
            panel.style.display = 'none';
        });

        document.getElementById('tm-inp-accent').addEventListener('input', (e) => {
            config.accentColor = e.target.value;
            saveConfig();
        });

        document.getElementById('tm-inp-bg').addEventListener('input', (e) => {
            config.bgColor = e.target.value;
            saveConfig();
        });

        document.getElementById('tm-inp-op').addEventListener('input', (e) => {
            config.bgOpacity = parseFloat(e.target.value);
            document.getElementById('tm-val-op').innerText = config.bgOpacity;
            saveConfig();
        });

        document.getElementById('tm-inp-rad').addEventListener('input', (e) => {
            config.borderRadius = parseInt(e.target.value, 10);
            document.getElementById('tm-val-rad').innerText = config.borderRadius;
            saveConfig();
        });

        document.getElementById('tm-btn-reset').addEventListener('click', () => {
            config = { ...defaultConfig };
            document.getElementById('tm-inp-accent').value = config.accentColor;
            document.getElementById('tm-inp-bg').value = config.bgColor;
            document.getElementById('tm-inp-op').value = config.bgOpacity;
            document.getElementById('tm-val-op').innerText = config.bgOpacity;
            document.getElementById('tm-inp-rad').value = config.borderRadius;
            document.getElementById('tm-val-rad').innerText = config.borderRadius;
            saveConfig();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createConfigUI);
    } else {
        createConfigUI();
    }
})();
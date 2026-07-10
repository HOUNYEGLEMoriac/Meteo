/* ============================================
   WEATHERPRO - APPLICATION PRINCIPALE
   Auteur : HOUNYEGLE Moriac
   ============================================ */

import { CONFIG, i18n, POPULAR_CITIES } from './config.js';
import * as api from './api.js';

/* ============================================
   SÉLECTION DES ÉLÉMENTS DOM
   ============================================ */
const cityInput     = document.getElementById('cityInput');
const searchBtn     = document.getElementById('searchBtn');
const langSelect    = document.getElementById('langSelect');
const themeToggle   = document.getElementById('themeToggle');
const geoBtn        = document.getElementById('geoBtn');
const browseBtn     = document.getElementById('browseBtn');
const modalOverlay  = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModal');
const modalSearch   = document.getElementById('modalSearch');
const resultsList   = document.getElementById('resultsList');
const popularSection= document.getElementById('popularSection');
const searchLoader  = document.getElementById('searchLoader');
const loaderContainer = document.getElementById('loaderContainer');
const toast         = document.getElementById('toast');
const toastMessage  = document.getElementById('toastMessage');

/* ============================================
   ÉTAT DE L'APPLICATION
   ============================================ */
let currentLang     = 'fr';
let searchTimeout   = null;
let toastTimeout    = null;
let lastCity        = '';

/* ============================================
   INITIALISATION
   ============================================ */
function init() {

    // ── Infos du développeur ──
    document.getElementById('year').textContent        = CONFIG.annee;
    document.getElementById('devLink').href            = CONFIG.portfolio;
    document.getElementById('githubLink').href         = CONFIG.github;
    document.getElementById('linkedinLink').href       = CONFIG.linkedin;
    document.getElementById('portfolioLink').href      = CONFIG.portfolio;

    // ── Événements Header ──
    searchBtn.addEventListener('click', () => {
        if (cityInput.value.trim()) updateWeather(cityInput.value.trim());
    });

    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && cityInput.value.trim()) {
            updateWeather(cityInput.value.trim());
        }
    });

    themeToggle.addEventListener('click', toggleTheme);

    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        document.documentElement.setAttribute('lang', currentLang);
        translateUI();
        if (lastCity) updateWeather(lastCity);
    });

    geoBtn.addEventListener('click', getLocation);

    // ── Événements Modal ──
    browseBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    modalSearch.addEventListener('input', handleModalSearch);

    // ── Météo par défaut ──
    updateWeather(CONFIG.defaultCity);

    // ── Message de bienvenue ──
    setTimeout(() => {
        showToast(i18n[currentLang].welcome, 'info');
    }, 1000);
}

/* ============================================
   MÉTÉO - MISE À JOUR PRINCIPALE
   ============================================ */
async function updateWeather(city) {
    if (!city.trim()) return;

    lastCity = city;
    showLoader(true);

    try {
        // Appels API en parallèle pour plus de rapidité
        const [weatherData, forecastData] = await Promise.all([
            api.getWeatherData(city, currentLang),
            api.getForecastData(city, currentLang)
        ]);

        renderCurrentWeather(weatherData);
        renderForecast(forecastData);
        cityInput.value = weatherData.name;
        lastCity = weatherData.name;

    } catch (error) {
        const msg = api.getErrorMessage(error.message, currentLang);
        showToast(msg, 'error');
    } finally {
        showLoader(false);
    }
}

/* ============================================
   RENDU - MÉTÉO ACTUELLE
   ============================================ */
function renderCurrentWeather(data) {
    // Ville et pays
    document.getElementById('cityName').innerHTML =
        `<i class="fas fa-map-marker-alt"></i> ${data.name}, ${data.sys.country}`;

    // Température
    document.getElementById('temperature').textContent = Math.round(data.main.temp);

    // Description
    document.getElementById('description').textContent = data.weather[0].description;

    // Icône
    document.getElementById('weatherIcon').src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    // Détails
    document.getElementById('humidityValue').textContent  = `${data.main.humidity}%`;
    document.getElementById('windValue').textContent      = `${Math.round(data.wind.speed * 3.6)} km/h`;
    document.getElementById('pressureValue').textContent  = `${data.main.pressure} hPa`;
    document.getElementById('feelsValue').textContent     = `${Math.round(data.main.feels_like)}°C`;

    // Date
    const date = new Date();
    document.getElementById('currentDate').textContent = date.toLocaleDateString(currentLang, {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    // Animation de mise à jour
    const section = document.getElementById('currentWeather');
    section.classList.remove('animate-fadeInUp');
    void section.offsetWidth; // Force reflow
    section.classList.add('animate-fadeInUp');
}

/* ============================================
   RENDU - PRÉVISIONS 5 JOURS
   ============================================ */
function renderForecast(data) {
    const container = document.getElementById('forecastContainer');
    container.innerHTML = '';

    // On filtre pour avoir 1 prévision par jour à midi
    const dailyData = data.list.filter(item =>
        item.dt_txt.includes('12:00:00')
    );

    dailyData.forEach((day, index) => {
        const date    = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString(currentLang, { weekday: 'short' });
        const desc    = day.weather[0].description;
        const temp    = Math.round(day.main.temp);
        const icon    = day.weather[0].icon;

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <p>${dayName}</p>
            <img 
                src="https://openweathermap.org/img/wn/${icon}.png" 
                alt="${desc}"
            >
            <p><strong>${temp}°C</strong></p>
            <p style="font-size:0.72rem; color:var(--text-muted); text-transform:capitalize;">
                ${desc}
            </p>
        `;

        container.appendChild(card);
    });
}

/* ============================================
   GÉOLOCALISATION
   ============================================ */
function getLocation() {
    if (!navigator.geolocation) {
        showToast(i18n[currentLang].geoNotSupported, 'error');
        return;
    }

    // Icône spinner pendant la recherche
    geoBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    geoBtn.disabled  = true;

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            try {
                const { latitude, longitude } = position.coords;

                const [weatherData, forecastData] = await Promise.all([
                    api.getWeatherByCoords(latitude, longitude, currentLang),
                    api.getForecastByCoords(latitude, longitude, currentLang)
                ]);

                renderCurrentWeather(weatherData);
                renderForecast(forecastData);
                cityInput.value = weatherData.name;
                lastCity = weatherData.name;

                showToast(i18n[currentLang].geoSuccess, 'success');

            } catch (error) {
                showToast(i18n[currentLang].geoError, 'error');
            } finally {
                // Restaurer l'icône
                geoBtn.innerHTML = '<i class="fas fa-location-crosshairs"></i>';
                geoBtn.disabled  = false;
            }
        },
        // Erreur de géoloc (refus utilisateur, etc.)
        () => {
            showToast(i18n[currentLang].geoError, 'error');
            geoBtn.innerHTML = '<i class="fas fa-location-crosshairs"></i>';
            geoBtn.disabled  = false;
        }
    );
}

/* ============================================
   MODAL - OUVERTURE / FERMETURE
   ============================================ */
function openModal() {
    modalOverlay.classList.add('active');
    modalSearch.value   = '';
    resultsList.innerHTML = '';
    showPopularCities();

    // Focus automatique
    setTimeout(() => modalSearch.focus(), 300);
}

function closeModal() {
    modalOverlay.classList.remove('active');
    modalSearch.value = '';
    resultsList.innerHTML = '';
}

/* ============================================
   MODAL - RECHERCHE EN TEMPS RÉEL
   ============================================ */
function handleModalSearch() {
    const query = modalSearch.value.trim();

    // Annule la recherche précédente
    clearTimeout(searchTimeout);

    if (query.length < 2) {
        resultsList.innerHTML = '';
        searchLoader.style.display = 'none';
        showPopularCities();
        return;
    }

    // Cache les villes populaires pendant la recherche
    popularSection.style.display = 'none';
    searchLoader.style.display   = 'block';

    // Délai pour ne pas spammer l'API
    searchTimeout = setTimeout(() => searchCities(query), CONFIG.searchDelay);
}

/* ============================================
   MODAL - APPEL API RECHERCHE
   ============================================ */
async function searchCities(query) {
    try {
        const results = await api.searchCitiesAPI(query, CONFIG.maxResults);

        searchLoader.style.display = 'none';
        renderResults(results, query);

    } catch (error) {
        searchLoader.style.display = 'none';
        resultsList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-wifi"></i>
                <p>${i18n[currentLang].connectionError}</p>
            </div>
        `;
    }
}

/* ============================================
   MODAL - AFFICHAGE DES RÉSULTATS
   ============================================ */
function renderResults(results, query) {
    resultsList.innerHTML = '';

    if (results.length === 0) {
        resultsList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-map-marker-slash"></i>
                <p>${i18n[currentLang].noResults} "<strong>${query}</strong>"</p>
            </div>
        `;
        return;
    }

    results.forEach((city, index) => {

        // Convertit le code pays (FR, BJ...) en emoji drapeau
        const flag = city.country
            ? city.country.toUpperCase().replace(/./g, char =>
                String.fromCodePoint(127397 + char.charCodeAt())
              )
            : '🌍';

        const item = document.createElement('div');
        item.className = 'result-item';
        item.style.animationDelay = `${index * 0.05}s`;

        item.innerHTML = `
            <div class="result-item-left">
                <span class="result-flag">${flag}</span>
                <div class="result-info">
                    <h4>${city.name}</h4>
                    <p>${city.state ? city.state + ', ' : ''}${city.country || ''}</p>
                </div>
            </div>
            <div class="result-item-right">
                <i class="fas fa-arrow-right"></i>
            </div>
        `;

        item.addEventListener('click', () => {
            cityInput.value = city.name;
            updateWeather(city.name);
            closeModal();
        });

        resultsList.appendChild(item);
    });
}

/* ============================================
   MODAL - VILLES POPULAIRES
   ============================================ */
function showPopularCities() {
    const grid = document.getElementById('popularGrid');
    popularSection.style.display = 'block';
    grid.innerHTML = '';

    // Titre traduit
    document.getElementById('popularTitle').innerHTML =
        `<i class="fas fa-fire"></i> ${i18n[currentLang].popularTitle}`;

    // Hint traduit
    const hintEl = document.getElementById('hintText');
    if (hintEl) hintEl.textContent = i18n[currentLang].searchHint;

    POPULAR_CITIES.forEach(city => {
        const chip = document.createElement('div');
        chip.className = 'popular-chip';
        chip.innerHTML = `${city.flag} ${city.name}`;

        chip.addEventListener('click', () => {
            cityInput.value = city.name;
            updateWeather(city.name);
            closeModal();
        });

        grid.appendChild(chip);
    });
}

/* ============================================
   TRADUCTION UI
   ============================================ */
function translateUI() {
    const t = i18n[currentLang];

    // Header
    cityInput.placeholder = t.searchPlaceholder;

    // Labels météo
    document.getElementById('labelHumidity').textContent = t.humidity;
    document.getElementById('labelWind').textContent     = t.wind;
    document.getElementById('labelPressure').textContent = t.pressure;
    document.getElementById('labelFeels').textContent    = t.feelsLike;

    // Prévisions
    document.getElementById('labelForecast').innerHTML =
        `<i class="fas fa-calendar-week"></i> ${t.forecast}`;

    // Modal
    const modalTitleEl = document.getElementById('modalTitle');
    if (modalTitleEl) modalTitleEl.textContent = t.modalTitle;

    const hintEl = document.getElementById('hintText');
    if (hintEl) hintEl.textContent = t.searchHint;

    // Loader
    const loaderText = document.getElementById('loaderText');
    if (loaderText) loaderText.textContent = t.loading;

    // Refresh villes populaires avec nouvelle langue
    showPopularCities();
}

/* ============================================
   LOADER
   ============================================ */
function showLoader(show) {
    if (!loaderContainer) return;

    const weatherSection = document.getElementById('currentWeather');
    const forecastSection = document.querySelector('.forecast-section');

    if (show) {
        loaderContainer.style.display  = 'flex';
        weatherSection.style.opacity   = '0.4';
        forecastSection.style.opacity  = '0.4';
    } else {
        loaderContainer.style.display  = 'none';
        weatherSection.style.opacity   = '1';
        forecastSection.style.opacity  = '1';
    }
}

/* ============================================
   TOAST NOTIFICATION
   ============================================ */
function showToast(message, type = 'info') {
    // Types : 'success', 'error', 'info'
    const icons = {
        success : 'fa-check-circle',
        error   : 'fa-exclamation-circle',
        info    : 'fa-info-circle'
    };

    // Reset classes
    toast.className = 'toast';
    toast.classList.add(type);

    // Contenu
    toast.querySelector('i').className = `fas ${icons[type]}`;
    toastMessage.textContent = message;

    // Afficher
    toast.classList.add('show');

    // Masquer après délai
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, CONFIG.toastDuration);
}

/* ============================================
   THÈME CLAIR / SOMBRE
   ============================================ */
function toggleTheme() {
    const html   = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';

    html.setAttribute('data-theme', isDark ? 'light' : 'dark');

    themeToggle.innerHTML = isDark
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';

    // Sauvegarde la préférence
    localStorage.setItem('weatherpro-theme', isDark ? 'light' : 'dark');
}

/* ============================================
   RESTAURER LE THÈME SAUVEGARDÉ
   ============================================ */
function restoreTheme() {
    const saved = localStorage.getItem('weatherpro-theme');
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
        themeToggle.innerHTML = saved === 'dark'
            ? '<i class="fas fa-moon"></i>'
            : '<i class="fas fa-sun"></i>';
    }
}

/* ============================================
   DÉMARRAGE
   ============================================ */
restoreTheme();
init();
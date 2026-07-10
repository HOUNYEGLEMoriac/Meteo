/* ============================================
   WEATHERPRO - API CALLS
   Auteur : HOUNYEGLE Moriac
   ============================================ */

import { CONFIG } from './config.js';

// ===== URL DE BASE =====
const BASE_URL = 'https://api.openweathermap.org';

/* ============================================
   MÉTÉO ACTUELLE
   Récupère la météo d'une ville par son nom
   ============================================ */
export async function getWeatherData(city, lang = 'fr') {
    try {
        const url = `${BASE_URL}/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${CONFIG.apiKey}&units=metric&lang=${lang}`;
        
        const response = await fetch(url);
        
        // Gestion des erreurs HTTP
        if (response.status === 404) {
            throw new Error('CITY_NOT_FOUND');
        }
        if (response.status === 401) {
            throw new Error('INVALID_API_KEY');
        }
        if (!response.ok) {
            throw new Error('SERVER_ERROR');
        }

        return await response.json();

    } catch (error) {
        // Si c'est une erreur réseau (pas internet)
        if (error.name === 'TypeError') {
            throw new Error('NETWORK_ERROR');
        }
        throw error;
    }
}

/* ============================================
   PRÉVISIONS 5 JOURS
   Récupère les prévisions toutes les 3h sur 5 jours
   ============================================ */
export async function getForecastData(city, lang = 'fr') {
    try {
        const url = `${BASE_URL}/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${CONFIG.apiKey}&units=metric&lang=${lang}`;

        const response = await fetch(url);

        if (response.status === 404) {
            throw new Error('CITY_NOT_FOUND');
        }
        if (response.status === 401) {
            throw new Error('INVALID_API_KEY');
        }
        if (!response.ok) {
            throw new Error('SERVER_ERROR');
        }

        return await response.json();

    } catch (error) {
        if (error.name === 'TypeError') {
            throw new Error('NETWORK_ERROR');
        }
        throw error;
    }
}

/* ============================================
   MÉTÉO PAR COORDONNÉES GPS
   Utilisée par le bouton géolocalisation
   ============================================ */
export async function getWeatherByCoords(lat, lon, lang = 'fr') {
    try {
        const url = `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${CONFIG.apiKey}&units=metric&lang=${lang}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('SERVER_ERROR');
        }

        return await response.json();

    } catch (error) {
        if (error.name === 'TypeError') {
            throw new Error('NETWORK_ERROR');
        }
        throw error;
    }
}

/* ============================================
   PRÉVISIONS PAR COORDONNÉES GPS
   ============================================ */
export async function getForecastByCoords(lat, lon, lang = 'fr') {
    try {
        const url = `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${CONFIG.apiKey}&units=metric&lang=${lang}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('SERVER_ERROR');
        }

        return await response.json();

    } catch (error) {
        if (error.name === 'TypeError') {
            throw new Error('NETWORK_ERROR');
        }
        throw error;
    }
}

/* ============================================
   GÉOCODAGE - RECHERCHE DE VILLES
   Utilisée par la barre de recherche de la modal
   Retourne une liste de villes correspondantes
   ============================================ */
export async function searchCitiesAPI(query, limit = 8) {
    try {
        const url = `${BASE_URL}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=${limit}&appid=${CONFIG.apiKey}`;

        const response = await fetch(url);

        if (response.status === 401) {
            throw new Error('INVALID_API_KEY');
        }
        if (!response.ok) {
            throw new Error('SERVER_ERROR');
        }

        const data = await response.json();
        return data; // Retourne un tableau de villes

    } catch (error) {
        if (error.name === 'TypeError') {
            throw new Error('NETWORK_ERROR');
        }
        throw error;
    }
}

/* ============================================
   UTILITAIRE - Convertir code erreur en message
   ============================================ */
export function getErrorMessage(errorCode, lang = 'fr') {
    const messages = {
        fr: {
            CITY_NOT_FOUND:  "Ville non trouvée. Essaie un autre nom.",
            INVALID_API_KEY: "Clé API invalide.",
            NETWORK_ERROR:   "Pas de connexion internet.",
            SERVER_ERROR:    "Erreur serveur. Réessaie plus tard."
        },
        en: {
            CITY_NOT_FOUND:  "City not found. Try another name.",
            INVALID_API_KEY: "Invalid API key.",
            NETWORK_ERROR:   "No internet connection.",
            SERVER_ERROR:    "Server error. Try again later."
        },
        es: {
            CITY_NOT_FOUND:  "Ciudad no encontrada. Intenta otro nombre.",
            INVALID_API_KEY: "Clave API inválida.",
            NETWORK_ERROR:   "Sin conexión a internet.",
            SERVER_ERROR:    "Error del servidor. Inténtalo más tarde."
        }
    };

    return messages[lang]?.[errorCode] || messages[lang]?.SERVER_ERROR;
}
/* ============================================
   WEATHERPRO - CONFIGURATION
   Auteur : HOUNYEGLE Moriac
   ============================================ */

// ===== CONFIG PRINCIPALE =====
const CONFIG = {
    apiKey: "cff7b8229b450dbc35599cd129910861",
    nom: "HOUNYEGLE Moriac",
    email: "hounyeglesedjromoriacchabroleb@gmail.com",
    github: "https://github.com/HOUNYEGLEMoriac",
    linkedin: "https://www.linkedin.com/in/moriac-chabrole-hounyegle-70a646401",
    portfolio: "https://portfolio-wine-one-oyr5ed4o28.vercel.app",
    localisation: "Cotonou, Bénin 🇧🇯",
    annee: 2025,

    // Ville par défaut au chargement
    defaultCity: "Cotonou",

    // Délai de recherche en ms (évite de spammer l'API)
    searchDelay: 500,

    // Nombre de résultats max dans la modal
    maxResults: 8,

    // Durée d'affichage du toast en ms
    toastDuration: 3000
};

// ===== TRADUCTIONS =====
const i18n = {
    fr: {
        // Header
        searchPlaceholder: "Rechercher une ville...",

        // Météo actuelle
        humidity: "Humidité",
        wind: "Vent",
        pressure: "Pression",
        feelsLike: "Ressenti",
        unit: "°C",

        // Prévisions
        forecast: "Prévisions sur 5 jours",

        // Modal
        modalTitle: "Rechercher une ville",
        searchHint: "Tape le nom d'une ville pour voir les suggestions",
        modalPlaceholder: "Ex: Paris, Tokyo, Cotonou...",
        popularTitle: "Villes populaires",
        noResults: "Aucune ville trouvée pour",
        connectionError: "Erreur de connexion",

        // Loader
        loading: "Chargement...",

        // Toast messages
        error: "Ville non trouvée. Essaie un autre nom.",
        geoError: "Impossible de récupérer ta position.",
        geoSuccess: "Position détectée !",
        geoNotSupported: "Géolocalisation non supportée par ton navigateur.",
        welcome: "Bienvenue sur WeatherPro ! 🌤️",

        // Jours de la semaine
        days: {
            short: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"],
            long: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"]
        },

        // Mois
        months: {
            short: ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"],
            long: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
                   "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]
        }
    },

    en: {
        // Header
        searchPlaceholder: "Search a city...",

        // Météo actuelle
        humidity: "Humidity",
        wind: "Wind",
        pressure: "Pressure",
        feelsLike: "Feels like",
        unit: "°C",

        // Prévisions
        forecast: "5-day forecast",

        // Modal
        modalTitle: "Search a city",
        searchHint: "Type a city name to see suggestions",
        modalPlaceholder: "Ex: Paris, Tokyo, Cotonou...",
        popularTitle: "Popular cities",
        noResults: "No city found for",
        connectionError: "Connection error",

        // Loader
        loading: "Loading...",

        // Toast messages
        error: "City not found. Try another name.",
        geoError: "Unable to retrieve your location.",
        geoSuccess: "Location detected!",
        geoNotSupported: "Geolocation is not supported by your browser.",
        welcome: "Welcome to WeatherPro! 🌤️",

        // Jours
        days: {
            short: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
            long: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        },

        // Mois
        months: {
            short: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            long: ["January", "February", "March", "April", "May", "June",
                   "July", "August", "September", "October", "November", "December"]
        }
    },

    es: {
        // Header
        searchPlaceholder: "Buscar ciudad...",

        // Météo actuelle
        humidity: "Humedad",
        wind: "Viento",
        pressure: "Presión",
        feelsLike: "Sensación",
        unit: "°C",

        // Prévisions
        forecast: "Pronóstico 5 días",

        // Modal
        modalTitle: "Buscar una ciudad",
        searchHint: "Escribe el nombre de una ciudad para ver sugerencias",
        modalPlaceholder: "Ej: París, Tokio, Cotonou...",
        popularTitle: "Ciudades populares",
        noResults: "No se encontró ciudad para",
        connectionError: "Error de conexión",

        // Loader
        loading: "Cargando...",

        // Toast messages
        error: "Ciudad no encontrada. Intenta otro nombre.",
        geoError: "No se puede obtener tu ubicación.",
        geoSuccess: "¡Ubicación detectada!",
        geoNotSupported: "Tu navegador no soporta geolocalización.",
        welcome: "¡Bienvenido a WeatherPro! 🌤️",

        // Jours
        days: {
            short: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
            long: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
        },

        // Mois
        months: {
            short: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
            long: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
                   "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]
        }
    }
};

// ===== VILLES POPULAIRES =====
const POPULAR_CITIES = [
    { name: "Cotonou",   country: "Bénin",         flag: "🇧🇯" },
    { name: "Paris",     country: "France",         flag: "🇫🇷" },
    { name: "London",    country: "UK",             flag: "🇬🇧" },
    { name: "New York",  country: "USA",            flag: "🇺🇸" },
    { name: "Tokyo",     country: "Japon",          flag: "🇯🇵" },
    { name: "Lagos",     country: "Nigeria",        flag: "🇳🇬" },
    { name: "Dakar",     country: "Sénégal",        flag: "🇸🇳" },
    { name: "Abidjan",   country: "Côte d'Ivoire",  flag: "🇨🇮" },
    { name: "Cairo",     country: "Égypte",         flag: "🇪🇬" },
    { name: "Dubai",     country: "Émirats",        flag: "🇦🇪" },
    { name: "Douala",    country: "Cameroun",       flag: "🇨🇲" },
    { name: "Accra",     country: "Ghana",          flag: "🇬🇭" },
    { name: "Nairobi",   country: "Kenya",          flag: "🇰🇪" },
    { name: "Madrid",    country: "Espagne",        flag: "🇪🇸" },
    { name: "Berlin",    country: "Allemagne",      flag: "🇩🇪" },
    { name: "São Paulo", country: "Brésil",         flag: "🇧🇷" }
];

export { CONFIG, i18n, POPULAR_CITIES };
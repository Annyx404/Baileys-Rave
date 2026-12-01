"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GLOBAL_DISPATCHER = exports.CODES_MAP = exports.PARSE_USERS_HEADERS = exports.PATCHED_IP_DATA = exports.PATCHED_DEVICE = exports.MOJO_AUTH_HEADERS = exports.API_HEADERS = exports.SOCKET_DEAD_TIMEOUT = exports.SOCKET_PING_DELAY = exports.UUID_PATTERN = exports.DEFAULT_LANGUAGE = exports.HASH_SECRET = exports.DISNEY_USER_AGENT = exports.DISNEY_SESSION_FILE = exports.DISNEY_CLIENT_KEY = exports.DISNEY_PLAY_URL = exports.DISNEY_EXPLORE_VERSION = exports.DISNEY_API_URL = exports.YOUTUBE_WEB_CLIENT_VERSION = exports.YOUTUBE_SEARCH_PARAMS = exports.YOUTUBE_SEARCH_URL = exports.VIDEO_URL_BASE = exports.RAVE_LINK_URL = exports.MOJO_AUTH_URL = exports.WE_MESH_API_URL = exports.EVENTS_API_URL = exports.PARSE_API_URL = exports.API_URL = exports.SYMBOLS = exports.VERSION = void 0;
const undici_1 = require("undici");
exports.VERSION = '0.3.6';
exports.SYMBOLS = '0123456789abcdef';
exports.API_URL = 'https://api1.a-l-p-a.com';
exports.PARSE_API_URL = 'https://api3.a-l-p-a.com';
exports.EVENTS_API_URL = 'https://api2.a-l-p-a.com';
exports.WE_MESH_API_URL = 'https://wallace2.red.wemesh.ca';
exports.MOJO_AUTH_URL = 'https://api.mojoauth.com';
exports.RAVE_LINK_URL = 'https://rave.link';
exports.VIDEO_URL_BASE = 'https://api.red.wemesh.ca';
exports.YOUTUBE_SEARCH_URL = 'https://www.youtube.com/youtubei/v1/search?key=AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8&prettyPrint=false';
exports.YOUTUBE_SEARCH_PARAMS = 'EgIQAQ%3D%3D';
exports.YOUTUBE_WEB_CLIENT_VERSION = '2.20221122.06.00';
exports.DISNEY_API_URL = 'https://disney.api.edge.bamgrid.com';
exports.DISNEY_EXPLORE_VERSION = 'v1.20';
exports.DISNEY_PLAY_URL = 'https://www.disneyplus.com/play';
exports.DISNEY_CLIENT_KEY = 'ZGlzbmV5JmJyb3dzZXImMS4wLjA.Cu56AgSfBTDag5NiRA81oLHkDZfu5L3CKadnefEAY84';
exports.DISNEY_SESSION_FILE = 'disney-sessao.json';
exports.DISNEY_USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36 Edg/134.0.0.0';
exports.HASH_SECRET = 'c3ab8ff13720e8ad9047dd39466b3c8974e592c2fa383d4a3960714caef0c4f2';
exports.DEFAULT_LANGUAGE = 'pt';
exports.UUID_PATTERN = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx';
exports.SOCKET_PING_DELAY = 10000;
exports.SOCKET_DEAD_TIMEOUT = 30000;
exports.API_HEADERS = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Connection: 'keep-alive',
    Host: 'api1.a-l-p-a.com',
    'User-Agent': 'Rave/2133 (8.1.93) (Android 666; PatheticDevsTriedToStopMe; FunnyASF; ru)',
    'WeMesh-API-Version': '4.0',
    'WeMesh-Platform': 'android',
    'Client-Version': '8.1.93',
};
exports.MOJO_AUTH_HEADERS = {
    Connection: 'keep-alive',
    'User-Agent': 'okhttp/5.1.0',
    Host: 'api.mojoauth.com',
    'Content-Type': 'application/json; charset=utf-8',
    'X-API-Key': '45af6a2e-4c1c-45a5-9874-df1eb3a22fe2',
};
exports.PATCHED_DEVICE = {
    adId: 'e1bbf669-e099-4559-8a8f-ecf44da51fc4',
    appVersionRelease: 2133,
    appVersionStr: '8.1.93',
    carriers: ['MegaFon RUS'],
    isBackground: true,
    isChromebook: false,
    isLandscape: false,
    isPhone: true,
    isTV: false,
    isTablet: false,
    isVPN: false,
    lang: 'ru',
    network: 'WIFI',
    osName: 'ANDROID',
    osVersion: '15',
    phoneModelBrand: 'Redmi',
    phoneModelManufacturer: 'Xiaomi',
    phoneModelModel: '24117RN76O',
    ramFree: 429,
    ramTotal: 512,
    ramUsed: 83,
    screenX: 1080,
    screenY: 2249,
    sdkVersion: 35,
};
exports.PATCHED_IP_DATA = {
    as: 'AS41733 JSC "ER-Telecom Holding"',
    asname: 'ZTELECOM-AS',
    city: 'St Petersburg',
    continent: 'Europe',
    continentCode: 'EU',
    country: 'Russia',
    countryCode: 'RU',
    currency: 'RUB',
    district: '',
    hosting: false,
    isp: 'Z-Telecom',
    lat: 59.8983,
    lon: 30.2618,
    mobile: false,
    offset: 10800,
    org: 'JSC ER-Telecom',
    proxy: false,
    query: '5.18.252.218',
    region: 'SPE',
    regionName: 'St.-Petersburg',
    status: 'success',
    timezone: 'Europe/Moscow',
    zip: '190990',
};
exports.PARSE_USERS_HEADERS = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Connection: 'keep-alive',
    'User-Agent': 'Parse Android SDK API Level 35',
    'X-Parse-Application-Id': '83a03c48-0f97-4f01-8a80-f603ea2a2270',
    'X-Parse-Installation-Id': '810ea3e5-b316-4409-afe7-a0abbef37ac2',
    'X-Parse-App-Build-Version': '2133',
    'X-Parse-App-Display-Version': '8.1.93',
    'X-Parse-OS-Version': '15',
};
exports.CODES_MAP = {
    400: {
        name: 'BaileysRaveException.BadRequest',
        message: 'Requisição inválida. Parâmetros incorretos.',
    },
    401: {
        name: 'BaileysRaveException.Unauthorized',
        message: 'Não autorizado. Credenciais inválidas.',
    },
    403: {
        name: 'BaileysRaveException.Forbidden',
        message: 'Proibido. Acesso negado.',
    },
    404: {
        name: 'BaileysRaveException.NotFound',
        message: 'Não encontrado. Recurso não encontrado.',
    },
    429: {
        name: 'BaileysRaveException.RateLimitExceeded',
        message: 'Limite de requisições excedido. Muitas requisições.',
    },
    500: {
        name: 'BaileysRaveException.InternalServerError',
        message: 'Erro interno do servidor. Algo deu errado.',
    },
};
exports.GLOBAL_DISPATCHER = new undici_1.Agent({
    connect: {
        rejectUnauthorized: false,
    },
});

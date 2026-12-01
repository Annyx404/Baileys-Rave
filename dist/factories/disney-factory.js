"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.DisneyFactory = exports.DisneyError = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const crypto_1 = require("crypto");
const undici_1 = require("undici");
const constants_1 = require("../constants");
const logger_1 = require("../utils/logger");
const disney_1 = require("../utils/disney");
class DisneyError extends Error {
    constructor(code, message, extra = {}) {
        super(message);
        this.name = 'DisneyError';
        this.code = code;
        this.extra = extra;
    }
}
exports.DisneyError = DisneyError;
const ACCESS_MARGIN_MS = 5 * 60 * 1000;
const CACHE_TTL_MS = 10 * 60 * 1000;
const SEASON_MAX_PAGES = 8;
const REFRESH_QUERY = 'mutation refreshToken($input:RefreshTokenInput!){refreshToken(refreshToken:$input){activeSession{sessionId}}}';
class DisneyFactory {
    constructor(sessionFile) {
        this.__mtime = 0;
        this.__cache = new Map();
        this.hasSession = () => {
            try {
                return !!this.__getSession().refreshToken;
            }
            catch (_a) {
                return false;
            }
        };
        this.search = async (query, limit = 5) => {
            var _a;
            const q = String(query).trim();
            if (!q)
                return [];
            const json = await this.__explore(`/explore/${constants_1.DISNEY_EXPLORE_VERSION}/search?query=${encodeURIComponent(q)}`);
            const results = (0, disney_1.parseDisneySearch)(json);
            if (results.length === 0 &&
                !(((_a = json === null || json === void 0 ? void 0 : json.data) === null || _a === void 0 ? void 0 : _a.page) && Array.isArray(json.data.page.containers))) {
                throw new DisneyError('rede', 'Disney search: unrecognized response format (layout changed?)');
            }
            return results.slice(0, Math.max(1, limit));
        };
        this.entity = async (entityId) => {
            const key = `entity:${entityId}`;
            const cached = this.__fromCache(key);
            if (cached)
                return cached;
            const json = await this.__explore(`/explore/${constants_1.DISNEY_EXPLORE_VERSION}/page/entity-${entityId}?disableSmartFocus=true&enhancedContainersLimit=15&limit=15`);
            const entity = (0, disney_1.parseDisneyEntity)(json, entityId);
            this.__toCache(key, entity);
            return entity;
        };
        this.resolve = async (query, options = {}) => {
            var _a, _b, _c;
            const results = await this.search(query, 10);
            const position = Math.max(1, Math.floor((_a = options.position) !== null && _a !== void 0 ? _a : 1));
            const hit = results[position - 1];
            if (!hit) {
                throw new DisneyError('sem-resultado', `Nenhum resultado para "${query}"`, {
                    total: results.length,
                });
            }
            const entity = await this.entity(hit.entityId);
            if (entity.kind === 'MOVIE' && entity.movie) {
                return { entity, playable: entity.movie };
            }
            if (entity.kind === 'SERIES') {
                const seasonNumber = Math.max(1, Math.floor((_b = options.season) !== null && _b !== void 0 ? _b : 1));
                const episodeNumber = Math.max(1, Math.floor((_c = options.episode) !== null && _c !== void 0 ? _c : 1));
                const season = entity.seasons.find((s) => s.number === seasonNumber);
                if (!season) {
                    throw new DisneyError('sem-temporada', `${entity.title} não tem a temporada ${seasonNumber}`, {
                        titulo: entity.title,
                        temporada: seasonNumber,
                        total: entity.seasons.length,
                    });
                }
                let episodes = season.episodes;
                let found = episodes.find((e) => e.episode === episodeNumber);
                if (!found) {
                    try {
                        episodes = await this.__seasonEpisodes(season.id);
                    }
                    catch (e) {
                        const veioNaPagina = season.episodes.length > 0;
                        if (!(e instanceof DisneyError) || e.code !== 'rede' || !veioNaPagina) {
                            throw e;
                        }
                    }
                    found = episodes.find((e) => e.episode === episodeNumber);
                }
                if (!found) {
                    throw new DisneyError('sem-episodio', `${entity.title} T${seasonNumber} não tem o episódio ${episodeNumber}`, {
                        titulo: entity.title,
                        temporada: seasonNumber,
                        episodio: episodeNumber,
                        total: episodes.length,
                    });
                }
                return { entity, playable: found };
            }
            throw new DisneyError('sem-conteudo', `Nada pra tocar em "${entity.title || query}"`, {
                titulo: entity.title || query,
            });
        };
        this.__seasonEpisodes = async (seasonId) => {
            const key = `season:${seasonId}`;
            const cached = this.__fromCache(key);
            if (cached)
                return cached;
            const all = [];
            let offset = 0;
            for (let page = 0; page < SEASON_MAX_PAGES; page++) {
                const json = await this.__explore(`/explore/${constants_1.DISNEY_EXPLORE_VERSION}/season/${seasonId}?limit=30${offset ? `&offset=${offset}` : ''}`);
                const before = all.length;
                for (const ep of (0, disney_1.collectDisneyEpisodes)(json, seasonId)) {
                    if (!all.some((x) => x.providerId === ep.providerId))
                        all.push(ep);
                }
                const pagination = (0, disney_1.findDisneyPagination)(json);
                if (all.length === before || !(pagination === null || pagination === void 0 ? void 0 : pagination.hasMore))
                    break;
                offset = all.length;
            }
            all.sort((a, b) => { var _a, _b; return ((_a = a.episode) !== null && _a !== void 0 ? _a : 0) - ((_b = b.episode) !== null && _b !== void 0 ? _b : 0); });
            this.__toCache(key, all);
            return all;
        };
        this.__fromCache = (key) => {
            const hit = this.__cache.get(key);
            if (!hit)
                return null;
            if (Date.now() - hit.at > CACHE_TTL_MS) {
                this.__cache.delete(key);
                return null;
            }
            return hit.value;
        };
        this.__toCache = (key, value) => {
            if (this.__cache.size > 60) {
                this.__cache.delete(this.__cache.keys().next().value);
            }
            this.__cache.set(key, { at: Date.now(), value });
        };
        this.__exploreHeaders = (token) => ({
            accept: 'application/json',
            authorization: `Bearer ${token}`,
            'accept-language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
            origin: 'https://www.disneyplus.com',
            referer: 'https://www.disneyplus.com/',
            'user-agent': constants_1.DISNEY_USER_AGENT,
            'x-application-version': '15f4cd16_bap',
            'x-bamsdk-client-id': 'disney-svod-3d9324fc',
            'x-bamsdk-platform': 'javascript/chromium/edge',
            'x-bamsdk-version': '35.6',
            'x-dss-edge-accept': 'vnd.dss.edge+json; version=2',
            'x-request-id': (0, crypto_1.randomUUID)(),
        });
        this.__explore = async (pathAndQuery, retry = true) => {
            const token = await this.__accessToken();
            let statusCode;
            let text;
            try {
                const resp = await (0, undici_1.request)(`${constants_1.DISNEY_API_URL}${pathAndQuery}`, {
                    method: 'GET',
                    headers: this.__exploreHeaders(token),
                });
                statusCode = resp.statusCode;
                text = await resp.body.text();
            }
            catch (e) {
                throw new DisneyError('rede', `Disney: sem resposta (${e.message})`);
            }
            if ((statusCode === 401 || statusCode === 403) && retry) {
                if (this.__mem)
                    this.__mem.accessToken = undefined;
                return await this.__explore(pathAndQuery, false);
            }
            if (statusCode < 200 || statusCode >= 300) {
                throw new DisneyError('rede', `Disney HTTP ${statusCode}`, { statusCode });
            }
            try {
                return JSON.parse(text);
            }
            catch (_a) {
                throw new DisneyError('rede', 'Disney: resposta que não é JSON');
            }
        };
        this.__getSession = () => {
            let stat;
            try {
                stat = fs.statSync(this.__file);
            }
            catch (_a) {
                if (this.__mem)
                    return this.__mem;
                throw new DisneyError('sem-sessao', `Arquivo da sessão da Disney não encontrado: ${this.__file}`);
            }
            if (!this.__mem || stat.mtimeMs !== this.__mtime) {
                const raw = fs.readFileSync(this.__file, 'utf8').trim();
                let parsed = {};
                if (raw.startsWith('{')) {
                    try {
                        parsed = JSON.parse(raw);
                    }
                    catch (_b) {
                        throw new DisneyError('sem-sessao', 'Arquivo da sessão da Disney com JSON quebrado');
                    }
                }
                else if (raw) {
                    parsed = { refreshToken: raw };
                }
                if (!parsed.refreshToken || typeof parsed.refreshToken !== 'string') {
                    throw new DisneyError('sem-sessao', 'Arquivo da sessão da Disney sem refreshToken');
                }
                this.__mem = {
                    refreshToken: parsed.refreshToken.trim(),
                    accessToken: parsed.accessToken,
                    expiresAt: parsed.expiresAt,
                };
                this.__mtime = stat.mtimeMs;
            }
            return this.__mem;
        };
        this.__saveSession = (session) => {
            this.__mem = session;
            try {
                const tmp = `${this.__file}.tmp`;
                fs.writeFileSync(tmp, JSON.stringify(session, null, 2), { mode: 0o600 });
                fs.renameSync(tmp, this.__file);
                this.__mtime = fs.statSync(this.__file).mtimeMs;
            }
            catch (e) {
                logger_1.LOGGER.child({ file: this.__file }).warn(`Disney: não consegui gravar a sessão (${e.message}); segue só na memória`);
            }
        };
        this.__accessToken = async () => {
            const session = this.__getSession();
            if (session.accessToken &&
                session.expiresAt &&
                Date.now() < session.expiresAt - ACCESS_MARGIN_MS) {
                return session.accessToken;
            }
            if (!this.__refreshing) {
                this.__refreshing = this.__refresh(session).finally(() => {
                    this.__refreshing = undefined;
                });
            }
            return await this.__refreshing;
        };
        this.__refresh = async (session) => {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
            let statusCode;
            let text;
            try {
                const resp = await (0, undici_1.request)(`${constants_1.DISNEY_API_URL}/graph/v1/device/graphql?op=refreshToken`, {
                    method: 'POST',
                    headers: {
                        accept: 'application/json',
                        authorization: `Bearer ${constants_1.DISNEY_CLIENT_KEY}`,
                        'content-type': 'application/json',
                        'accept-language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
                        origin: 'https://www.disneyplus.com',
                        referer: 'https://www.disneyplus.com/',
                        'user-agent': constants_1.DISNEY_USER_AGENT,
                        'x-application-version': '1.1.2',
                        'x-bamsdk-client-id': 'disney-svod-3d9324fc',
                        'x-bamsdk-platform': 'javascript/chromium/edge',
                        'x-bamsdk-platform-id': 'browser',
                        'x-bamsdk-version': '35.6',
                        'x-disney-identity-client-id': 'DTCI-DISNEYPLUS.WEB',
                        'x-dss-edge-accept': 'vnd.dss.edge+json; version=2',
                        'x-request-id': (0, crypto_1.randomUUID)(),
                    },
                    body: JSON.stringify({
                        query: REFRESH_QUERY,
                        variables: { input: { refreshToken: session.refreshToken } },
                        operationName: 'refreshToken',
                    }),
                });
                statusCode = resp.statusCode;
                text = await resp.body.text();
            }
            catch (e) {
                throw new DisneyError('rede', `Disney: sem resposta na renovação (${e.message})`);
            }
            let json = null;
            try {
                json = JSON.parse(text);
            }
            catch (_l) {
            }
            const token = (_b = (_a = json === null || json === void 0 ? void 0 : json.extensions) === null || _a === void 0 ? void 0 : _a.sdk) === null || _b === void 0 ? void 0 : _b.token;
            if (!(token === null || token === void 0 ? void 0 : token.accessToken) || !(token === null || token === void 0 ? void 0 : token.refreshToken)) {
                if (statusCode >= 500) {
                    throw new DisneyError('rede', `Disney HTTP ${statusCode} na renovação`, { statusCode });
                }
                const reason = (_k = (_e = (_d = (_c = json === null || json === void 0 ? void 0 : json.errors) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.message) !== null && _e !== void 0 ? _e : (_j = (_h = (_g = (_f = json === null || json === void 0 ? void 0 : json.extensions) === null || _f === void 0 ? void 0 : _f.operation) === null || _g === void 0 ? void 0 : _g.operations) === null || _h === void 0 ? void 0 : _h[0]) === null || _j === void 0 ? void 0 : _j.errorCode) !== null && _k !== void 0 ? _k : `HTTP ${statusCode}`;
                throw new DisneyError('sessao-invalida', `A Disney recusou a renovação da sessão (${reason})`, { statusCode });
            }
            const expiresInMs = (Number(token.expiresIn) || 14400) * 1000;
            this.__saveSession({
                refreshToken: String(token.refreshToken),
                accessToken: String(token.accessToken),
                expiresAt: Date.now() + expiresInMs,
            });
            return String(token.accessToken);
        };
        this.__file = path.resolve(process.cwd(), sessionFile || process.env.RAVE_DISNEY_SESSION || constants_1.DISNEY_SESSION_FILE);
    }
    get sessionFile() {
        return this.__file;
    }
}
exports.DisneyFactory = DisneyFactory;

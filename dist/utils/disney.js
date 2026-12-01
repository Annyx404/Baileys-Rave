"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildRaveDisneyBody = exports.disneyIsoDuration = exports.parseDisneyEntity = exports.findDisneyPagination = exports.collectDisneyEpisodes = exports.parseDisneyEpisode = exports.parseDisneySearch = exports.disneyImageUrl = void 0;
const IMAGE_BASE = 'https://disney.images.edge.bamgrid.com/ripcut-delivery/v1/variant/disney';
const disneyImageUrl = (imageId, width = 1280) => `${IMAGE_BASE}/${imageId}/compose?format=jpeg&label=standard_regular_list_178&width=${width}`;
exports.disneyImageUrl = disneyImageUrl;
const thumbnailsOf = (imageId) => {
    if (!imageId)
        return { low: '', med: '', high: '' };
    return {
        low: (0, exports.disneyImageUrl)(imageId, 480),
        med: (0, exports.disneyImageUrl)(imageId, 858),
        high: (0, exports.disneyImageUrl)(imageId, 1280),
    };
};
const firstImageId = (artwork) => {
    var _a, _b, _c;
    const std = artwork === null || artwork === void 0 ? void 0 : artwork.standard;
    const order = ['thumbnail', 'tile', 'background', 'up_next'];
    for (const slot of order) {
        const node = (_a = std === null || std === void 0 ? void 0 : std[slot]) !== null && _a !== void 0 ? _a : (_b = artwork === null || artwork === void 0 ? void 0 : artwork.up_next) === null || _b === void 0 ? void 0 : _b[slot];
        const id = (_c = node === null || node === void 0 ? void 0 : node['1.78']) === null || _c === void 0 ? void 0 : _c.imageId;
        if (typeof id === 'string' && id)
            return id;
    }
    return undefined;
};
const pickDescription = (visuals) => {
    var _a, _b, _c;
    const d = visuals === null || visuals === void 0 ? void 0 : visuals.description;
    return String((_c = (_b = (_a = d === null || d === void 0 ? void 0 : d.full) !== null && _a !== void 0 ? _a : d === null || d === void 0 ? void 0 : d.medium) !== null && _b !== void 0 ? _b : d === null || d === void 0 ? void 0 : d.brief) !== null && _c !== void 0 ? _c : '');
};
const pickRuntimeSeconds = (visuals) => {
    var _a, _b, _c, _d;
    const ms = Number((_d = (_a = visuals === null || visuals === void 0 ? void 0 : visuals.durationMs) !== null && _a !== void 0 ? _a : (_c = (_b = visuals === null || visuals === void 0 ? void 0 : visuals.metastringParts) === null || _b === void 0 ? void 0 : _b.runtime) === null || _c === void 0 ? void 0 : _c.runtimeMs) !== null && _d !== void 0 ? _d : 0);
    return Number.isFinite(ms) && ms > 0 ? Math.floor(ms / 1000) : 0;
};
const playbackAction = (actions) => (Array.isArray(actions) ? actions : []).find((a) => (a === null || a === void 0 ? void 0 : a.type) === 'playback' && typeof (a === null || a === void 0 ? void 0 : a.deeplinkId) === 'string');
const parseDisneySearch = (json) => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const containers = (_c = (_b = (_a = json === null || json === void 0 ? void 0 : json.data) === null || _a === void 0 ? void 0 : _a.page) === null || _b === void 0 ? void 0 : _b.containers) !== null && _c !== void 0 ? _c : [];
    const results = [];
    const seen = new Set();
    for (const container of containers) {
        for (const item of (_d = container === null || container === void 0 ? void 0 : container.items) !== null && _d !== void 0 ? _d : []) {
            const action = ((_e = item === null || item === void 0 ? void 0 : item.actions) !== null && _e !== void 0 ? _e : []).find((a) => typeof (a === null || a === void 0 ? void 0 : a.pageId) === 'string' && a.pageId.startsWith('entity-'));
            const entityId = String((_f = action === null || action === void 0 ? void 0 : action.pageId) !== null && _f !== void 0 ? _f : '').replace(/^entity-/, '');
            const title = String((_h = (_g = item === null || item === void 0 ? void 0 : item.visuals) === null || _g === void 0 ? void 0 : _g.title) !== null && _h !== void 0 ? _h : '').trim();
            if (!entityId || !title || seen.has(entityId))
                continue;
            seen.add(entityId);
            results.push({
                entityId,
                title,
                description: pickDescription(item === null || item === void 0 ? void 0 : item.visuals),
            });
        }
    }
    return results;
};
exports.parseDisneySearch = parseDisneySearch;
const parseDisneyEpisode = (item, seasonId) => {
    var _a, _b, _c, _d;
    const v = item === null || item === void 0 ? void 0 : item.visuals;
    const play = playbackAction(item === null || item === void 0 ? void 0 : item.actions);
    const providerId = String((_b = (_a = play === null || play === void 0 ? void 0 : play.deeplinkId) !== null && _a !== void 0 ? _a : item === null || item === void 0 ? void 0 : item.id) !== null && _b !== void 0 ? _b : '');
    const season = Number(v === null || v === void 0 ? void 0 : v.seasonNumber);
    const episode = Number(v === null || v === void 0 ? void 0 : v.episodeNumber);
    if (!providerId || !Number.isFinite(season) || !Number.isFinite(episode)) {
        return null;
    }
    if (v === null || v === void 0 ? void 0 : v.isUnavailable)
        return null;
    const episodeTitle = String((_c = v === null || v === void 0 ? void 0 : v.episodeTitle) !== null && _c !== void 0 ? _c : '').trim();
    const imageId = firstImageId(v === null || v === void 0 ? void 0 : v.artwork);
    const thumbs = thumbnailsOf(imageId);
    return {
        providerId,
        kind: 'EPISODE',
        title: episodeTitle ? `S${season}E${episode} - ${episodeTitle}` : `S${season}E${episode}`,
        author: String((_d = v === null || v === void 0 ? void 0 : v.title) !== null && _d !== void 0 ? _d : '').trim(),
        description: pickDescription(v),
        durationSeconds: pickRuntimeSeconds(v),
        thumbnail: thumbs.high,
        thumbnails: thumbs,
        season,
        episode,
        seasonId,
    };
};
exports.parseDisneyEpisode = parseDisneyEpisode;
const collectDisneyEpisodes = (json, seasonId) => {
    const found = [];
    const seen = new Set();
    const walk = (node, depth) => {
        var _a;
        if (!node || typeof node !== 'object' || depth > 12)
            return;
        if (Array.isArray(node)) {
            for (const n of node)
                walk(n, depth + 1);
            return;
        }
        if (((_a = node === null || node === void 0 ? void 0 : node.visuals) === null || _a === void 0 ? void 0 : _a.episodeNumber) !== undefined && (node === null || node === void 0 ? void 0 : node.actions)) {
            const ep = (0, exports.parseDisneyEpisode)(node, seasonId);
            if (ep && !seen.has(ep.providerId)) {
                seen.add(ep.providerId);
                found.push(ep);
            }
            return;
        }
        for (const key of Object.keys(node))
            walk(node[key], depth + 1);
    };
    walk(json, 0);
    return found;
};
exports.collectDisneyEpisodes = collectDisneyEpisodes;
const findDisneyPagination = (json) => {
    let result = null;
    const walk = (node, depth) => {
        if (result || !node || typeof node !== 'object' || depth > 12)
            return;
        if (!Array.isArray(node) && node.pagination && typeof node.pagination === 'object') {
            result = {
                hasMore: !!node.pagination.hasMore,
                currentOffset: Number(node.pagination.currentOffset) || 0,
            };
            return;
        }
        for (const key of Object.keys(node))
            walk(node[key], depth + 1);
    };
    walk(json, 0);
    return result;
};
exports.findDisneyPagination = findDisneyPagination;
const seasonNumberOf = (name, fallback) => {
    const m = String(name).match(/\d+/);
    return m ? Number(m[0]) : fallback;
};
const parseDisneyEntity = (json, entityId) => {
    var _a, _b, _c, _d, _e;
    const page = (_a = json === null || json === void 0 ? void 0 : json.data) === null || _a === void 0 ? void 0 : _a.page;
    const title = String((_c = (_b = page === null || page === void 0 ? void 0 : page.visuals) === null || _b === void 0 ? void 0 : _b.title) !== null && _c !== void 0 ? _c : '').trim();
    const containers = (_d = page === null || page === void 0 ? void 0 : page.containers) !== null && _d !== void 0 ? _d : [];
    const episodesContainer = containers.find((c) => (c === null || c === void 0 ? void 0 : c.type) === 'episodes');
    if (episodesContainer) {
        const seasons = ((_e = episodesContainer.seasons) !== null && _e !== void 0 ? _e : []).map((s, i) => {
            var _a, _b, _c, _d;
            const name = String((_b = (_a = s === null || s === void 0 ? void 0 : s.visuals) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : '');
            const id = String((_c = s === null || s === void 0 ? void 0 : s.id) !== null && _c !== void 0 ? _c : '');
            const episodes = ((_d = s === null || s === void 0 ? void 0 : s.items) !== null && _d !== void 0 ? _d : [])
                .map((it) => (0, exports.parseDisneyEpisode)(it, id))
                .filter((e) => !!e);
            return { id, number: seasonNumberOf(name, i + 1), name, episodes };
        });
        return { entityId, title, kind: 'SERIES', seasons };
    }
    const play = playbackAction(page === null || page === void 0 ? void 0 : page.actions);
    if (play) {
        const v = page === null || page === void 0 ? void 0 : page.visuals;
        const imageId = firstImageId(v === null || v === void 0 ? void 0 : v.artwork);
        const thumbs = thumbnailsOf(imageId);
        return {
            entityId,
            title,
            kind: 'MOVIE',
            seasons: [],
            movie: {
                providerId: String(play.deeplinkId),
                kind: 'MOVIE',
                title,
                author: title,
                description: pickDescription(v),
                durationSeconds: pickRuntimeSeconds(v),
                thumbnail: thumbs.high,
                thumbnails: thumbs,
            },
        };
    }
    return { entityId, title, kind: 'UNKNOWN', seasons: [] };
};
exports.parseDisneyEntity = parseDisneyEntity;
const disneyIsoDuration = (totalSeconds) => {
    const s = Math.max(0, Math.floor(totalSeconds));
    return `PT${Math.floor(s / 3600)}H${Math.floor((s % 3600) / 60)}M${s % 60}S`;
};
exports.disneyIsoDuration = disneyIsoDuration;
const buildRaveDisneyBody = (p, playUrlBase = 'https://www.disneyplus.com/play') => {
    const body = {
        author: p.author,
        description: p.description,
        duration: (0, exports.disneyIsoDuration)(p.durationSeconds),
        isLive: false,
        providerId: p.providerId,
        publishedAt: '',
        thumbnail: p.thumbnail,
        thumbnails: p.thumbnails,
        title: p.title,
        url: `${playUrlBase}/${p.providerId}`,
        viewCount: 0,
    };
    body.metadata =
        p.kind === 'EPISODE'
            ? {
                creditsLength: 0,
                episode: p.episode,
                season: p.season,
                seriesId: p.seasonId,
                videoKind: 'EPISODE',
            }
            : { creditsLength: 0, videoKind: 'MOVIE' };
    return body;
};
exports.buildRaveDisneyBody = buildRaveDisneyBody;

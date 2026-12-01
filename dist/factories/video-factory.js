"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFactory = exports.raveDisneyUrl = exports.raveVideoUrl = exports.toIsoDuration = void 0;
const zod_1 = require("zod");
const undici_1 = require("undici");
const constants_1 = require("../constants");
const disney_1 = require("../utils/disney");
const youtube_1 = require("../utils/youtube");
const toIsoDuration = (totalSeconds) => {
    const s = Math.max(0, Math.floor(totalSeconds));
    return `PT${Math.floor(s / 3600)}H${Math.floor((s % 3600) / 60)}M${s % 60}S`;
};
exports.toIsoDuration = toIsoDuration;
const raveVideoUrl = (video, base = constants_1.VIDEO_URL_BASE) => /^https?:\/\//i.test(video)
    ? video
    : `${base.replace(/\/+$/, '')}/videos/youtube/${video}`;
exports.raveVideoUrl = raveVideoUrl;
const raveDisneyUrl = (video, base = constants_1.VIDEO_URL_BASE) => /^https?:\/\//i.test(video)
    ? video
    : `${base.replace(/\/+$/, '')}/videos/disney/${video}`;
exports.raveDisneyUrl = raveDisneyUrl;
class VideoFactory {
    constructor(http) {
        this.registerYoutube = async (video) => {
            var _a, _b, _c, _d;
            const body = {
                description: (_a = video.description) !== null && _a !== void 0 ? _a : '',
                duration: typeof video.duration === 'number'
                    ? (0, exports.toIsoDuration)(video.duration)
                    : video.duration,
                isLive: !!video.isLive,
                providerId: video.providerId,
                thumbnail: video.thumbnail,
                thumbnails: (_b = video.thumbnails) !== null && _b !== void 0 ? _b : { low: video.thumbnail },
                title: video.title,
                url: (_c = video.url) !== null && _c !== void 0 ? _c : `http://www.youtube.com/watch?v=${video.providerId}`,
                viewCount: (_d = video.viewCount) !== null && _d !== void 0 ? _d : 0,
            };
            if (video.author !== undefined)
                body.author = video.author;
            if (video.maturity !== undefined)
                body.maturity = video.maturity;
            const resp = await this.__http.sendPost({ path: '/videos/youtube', body: JSON.stringify(body) }, (0, zod_1.any)());
            return resp.data;
        };
        this.getYoutube = async (raveVideoId) => {
            const resp = await this.__http.sendGet({ path: `/videos/youtube/${raveVideoId}` }, (0, zod_1.any)());
            return resp.data;
        };
        this.registerDisney = async (playable) => {
            const resp = await this.__http.sendPost({
                path: '/videos/disney',
                body: JSON.stringify((0, disney_1.buildRaveDisneyBody)(playable)),
            }, (0, zod_1.any)());
            return resp.data;
        };
        this.getDisney = async (raveVideoId) => {
            const resp = await this.__http.sendGet({ path: `/videos/disney/${raveVideoId}` }, (0, zod_1.any)());
            return resp.data;
        };
        this.disneyUrl = (raveVideoId, base) => (0, exports.raveDisneyUrl)(raveVideoId, base);
        this.searchYoutube = async (query, limit = 5) => {
            var _a;
            const { statusCode, body } = await (0, undici_1.request)(constants_1.YOUTUBE_SEARCH_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36',
                },
                body: JSON.stringify({
                    query,
                    params: constants_1.YOUTUBE_SEARCH_PARAMS,
                    context: {
                        client: {
                            clientName: 'WEB',
                            clientVersion: constants_1.YOUTUBE_WEB_CLIENT_VERSION,
                        },
                    },
                }),
            });
            if (statusCode < 200 || statusCode >= 300) {
                await body.text().catch(() => '');
                throw new Error(`Falha na busca do YouTube (HTTP ${statusCode})`);
            }
            const json = await body.json();
            const results = (0, youtube_1.parseYoutubeSearch)(json).slice(0, Math.max(1, limit));
            if (results.length === 0 &&
                !((_a = json === null || json === void 0 ? void 0 : json.contents) === null || _a === void 0 ? void 0 : _a.twoColumnSearchResultsRenderer)) {
                throw new Error('Busca do YouTube: formato de resposta não reconhecido (o layout pode ter mudado)');
            }
            return results;
        };
        this.__http = http;
    }
}
exports.VideoFactory = VideoFactory;

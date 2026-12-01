"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseYoutubeSearch = exports.parseViewCount = exports.parseClockDuration = void 0;
const parseClockDuration = (text) => {
    if (!text)
        return 0;
    const parts = text.split(':').map((p) => Number(p.trim()));
    if (parts.length === 0 || parts.some((n) => !Number.isFinite(n)))
        return 0;
    return parts.reduce((total, n) => total * 60 + n, 0);
};
exports.parseClockDuration = parseClockDuration;
const joinRuns = (node) => {
    if (!node)
        return '';
    if (typeof node.simpleText === 'string')
        return node.simpleText;
    if (Array.isArray(node.runs))
        return node.runs.map((r) => { var _a; return (_a = r === null || r === void 0 ? void 0 : r.text) !== null && _a !== void 0 ? _a : ''; }).join('');
    return '';
};
const parseViewCount = (renderer) => {
    const full = joinRuns(renderer === null || renderer === void 0 ? void 0 : renderer.viewCountText).trim();
    const digits = full.replace(/[^\d]/g, '');
    if (digits)
        return Number(digits);
    const short = joinRuns(renderer === null || renderer === void 0 ? void 0 : renderer.shortViewCountText).trim();
    const match = short.match(/(\d+(?:[.,]\d+)?)\s*([KMB])\b/i);
    if (match) {
        const mult = { K: 1e3, M: 1e6, B: 1e9 }[match[2].toUpperCase()];
        return Math.round(Number(match[1].replace(',', '.')) * mult);
    }
    const shortDigits = short.replace(/[^\d]/g, '');
    if (shortDigits)
        return Number(shortDigits);
    return full || short ? 0 : null;
};
exports.parseViewCount = parseViewCount;
const isLiveRenderer = (renderer) => {
    var _a;
    if (!(renderer === null || renderer === void 0 ? void 0 : renderer.lengthText))
        return true;
    const badges = JSON.stringify((_a = renderer.badges) !== null && _a !== void 0 ? _a : []);
    return /LIVE_NOW/i.test(badges);
};
const parseYoutubeSearch = (json) => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const sections = (_e = (_d = (_c = (_b = (_a = json === null || json === void 0 ? void 0 : json.contents) === null || _a === void 0 ? void 0 : _a.twoColumnSearchResultsRenderer) === null || _b === void 0 ? void 0 : _b.primaryContents) === null || _c === void 0 ? void 0 : _c.sectionListRenderer) === null || _d === void 0 ? void 0 : _d.contents) !== null && _e !== void 0 ? _e : [];
    const results = [];
    for (const section of sections) {
        for (const item of (_g = (_f = section === null || section === void 0 ? void 0 : section.itemSectionRenderer) === null || _f === void 0 ? void 0 : _f.contents) !== null && _g !== void 0 ? _g : []) {
            const v = item === null || item === void 0 ? void 0 : item.videoRenderer;
            if (!(v === null || v === void 0 ? void 0 : v.videoId))
                continue;
            const live = isLiveRenderer(v);
            const durationText = joinRuns(v.lengthText);
            results.push({
                providerId: String(v.videoId),
                title: joinRuns(v.title).trim() || String(v.videoId),
                durationSeconds: live ? 0 : (0, exports.parseClockDuration)(durationText),
                durationText,
                author: joinRuns((_h = v.ownerText) !== null && _h !== void 0 ? _h : v.longBylineText).trim(),
                viewCount: live ? null : (0, exports.parseViewCount)(v),
                thumbnail: `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
                isLive: live,
                url: `http://www.youtube.com/watch?v=${v.videoId}`,
            });
        }
    }
    return results;
};
exports.parseYoutubeSearch = parseYoutubeSearch;

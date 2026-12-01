"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeshFactory = void 0;
const undici_1 = require("undici");
const crypto_1 = require("crypto");
const zod_1 = __importDefault(require("zod"));
const constants_1 = require("../constants");
const responses_1 = require("../schemas/responses");
const utils_1 = require("../utils/utils");
const mesh_socket_1 = require("../core/mesh-socket");
const video_factory_1 = require("./video-factory");
class MeshFactory {
    constructor(config = {}, http, account) {
        this.__getRaveLink = async (meshLink) => {
            const meshId = (0, utils_1.matchMeshId)(await this.__http.sendRaw({
                method: 'GET',
                path: meshLink,
            }, zod_1.default.string()));
            return await this.get(meshId);
        };
        this.get = async (meshId) => {
            return await this.__http.sendGet({
                path: `/meshes/${meshId}`,
            }, responses_1.GetMeshSchema);
        };
        this.getByLink = async (meshLink) => {
            if (meshLink.startsWith(constants_1.RAVE_LINK_URL))
                return await this.__getRaveLink(meshLink);
            const { headers } = await (0, undici_1.request)(meshLink);
            return await this.get((0, utils_1.parseMeshId)(headers.location));
        };
        this.getMany = async (params = {
            limit: 20,
            isPublic: true,
        }) => {
            var _a;
            return await this.__http.sendGet({
                path: `/meshes/self?deviceId=${(_a = this.__config.credentials) === null || _a === void 0 ? void 0 : _a.deviceId}&public=${!!params.isPublic}&friends=${!!params.hasFriends}&local=${!!params.local}&invited=${!!params.hasInvited}&limit=${params.limit}&lang=fuckravedevs`,
            }, responses_1.GetManyMeshesSchema);
        };
        this.getUsers = async (meshId) => {
            return (await this.get(meshId)).data.users;
        };
        this.kick = async (meshId, userIds, includeOnline = false) => {
            var _a;
            const ids = (Array.isArray(userIds) ? userIds : [userIds]).map(Number);
            return await this.__http.sendPost({
                path: `/meshes/${meshId}/kick`,
                body: JSON.stringify({
                    deviceId: (_a = this.__config.credentials) === null || _a === void 0 ? void 0 : _a.deviceId,
                    ids,
                    includeOnline,
                }),
            }, zod_1.default.any());
        };
        this.transferLeadership = async (meshId, newLeaderId) => {
            const resp = await this.__http.sendPost({
                path: `/meshes/${meshId}/transferleadership`,
                body: JSON.stringify({ newLeaderId: Number(newLeaderId) }),
            }, zod_1.default.any());
            return !!(resp === null || resp === void 0 ? void 0 : resp.success);
        };
        this.updateSettings = async (meshId, changes = {}) => {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
            const atual = (_b = (_a = (await this.get(meshId))) === null || _a === void 0 ? void 0 : _a.data) !== null && _b !== void 0 ? _b : {};
            const settings = {
                isFriend: (_c = changes.isFriend) !== null && _c !== void 0 ? _c : !!atual.isFriend,
                isLocal: (_d = changes.isLocal) !== null && _d !== void 0 ? _d : !!atual.isLocal,
                isPublic: (_e = changes.isPublic) !== null && _e !== void 0 ? _e : !!atual.isPublic,
                lat: (_f = changes.lat) !== null && _f !== void 0 ? _f : 0,
                lng: (_g = changes.lng) !== null && _g !== void 0 ? _g : 0,
                playMode: (_j = (_h = changes.playMode) !== null && _h !== void 0 ? _h : atual.playMode) !== null && _j !== void 0 ? _j : 'VOTE',
                radius: (_k = changes.radius) !== null && _k !== void 0 ? _k : 0,
                voipMode: (_m = (_l = changes.voipMode) !== null && _l !== void 0 ? _l : atual.voipMode) !== null && _m !== void 0 ? _m : 'ALL',
            };
            return await this.__http.sendPut({
                path: `/meshes/${meshId}`,
                body: JSON.stringify(settings),
            }, responses_1.GetMeshSchema);
        };
        this.setPrivacy = async (meshId, privacy) => this.updateSettings(meshId, {
            isPublic: privacy === 'public',
            isFriend: privacy === 'friends',
        });
        this.mute = async (meshId, userId) => {
            const resp = await this.__http.sendPost({ path: `/meshes/${meshId}/mute/${Number(userId)}`, body: '{}' }, zod_1.default.any());
            return !!(resp === null || resp === void 0 ? void 0 : resp.success);
        };
        this.unmute = async (meshId, userId) => {
            const resp = await this.__http.sendPost({ path: `/meshes/${meshId}/unmute/${Number(userId)}`, body: '{}' }, zod_1.default.any());
            return !!(resp === null || resp === void 0 ? void 0 : resp.success);
        };
        this.setState = async (meshId, state, position) => {
            return await this.__http.sendPut({
                path: `/meshes/${meshId}/state`,
                body: JSON.stringify({
                    position,
                    state,
                    time: Date.now() / 1000,
                }),
            }, zod_1.default.any());
        };
        this.requestMediaUpload = async (meshId, mime) => {
            var _a, _b;
            const resp = await this.__http.sendPost({
                path: `/meshes/${meshId}/images/upload`,
                body: JSON.stringify({
                    media: [{ index: 0, isExplicit: false, mime }],
                }),
            }, zod_1.default.any());
            return (_b = (_a = resp === null || resp === void 0 ? void 0 : resp.data) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
        };
        this.uploadMedia = async (meshId, data, mime) => {
            const info = await this.requestMediaUpload(meshId, mime);
            if (!(info === null || info === void 0 ? void 0 : info.uploadUrl))
                throw new Error('A resposta de upload não contém uploadUrl');
            const put = await (0, undici_1.request)(info.uploadUrl, {
                method: 'PUT',
                headers: { 'Content-Type': mime },
                body: data,
            });
            const text = await put.body.text().catch(() => '');
            if (put.statusCode >= 300) {
                throw new Error(`Upload de mídia rejeitado (HTTP ${put.statusCode}): ${text.slice(0, 200)}`);
            }
            return info.postingUrl;
        };
        this.join = async (meshId) => {
            var _a;
            const mesh = await this.get(meshId);
            await this.__http.sendPost({
                baseUrl: constants_1.EVENTS_API_URL,
                path: '/api/event',
                body: JSON.stringify({
                    device: Object.assign(Object.assign({}, constants_1.PATCHED_DEVICE), { id: (_a = this.__config.credentials) === null || _a === void 0 ? void 0 : _a.deviceId }),
                    event: 'mesh_join',
                    mesh: {
                        id: meshId,
                        numFriends: 0,
                        numStrangers: 0,
                        numTotal: 1,
                        visibility: 'PRIVATE',
                    },
                    screen: {
                        name: 'LobbyActivity',
                    },
                    sessionId: (0, crypto_1.randomUUID)(),
                    user: {
                        id: this.__account.id,
                        ip_api_data: constants_1.PATCHED_IP_DATA,
                    },
                }),
            }, responses_1.StatusSchema);
            return new mesh_socket_1.MeshSocket({
                meshId: meshId,
                server: mesh.data.server,
                userId: this.__account.id,
                credentials: {
                    deviceId: this.__config.credentials.deviceId,
                    token: this.__config.credentials.token,
                },
                proxy: this.__http.proxy,
            });
        };
        this.vote = async (meshId, video, urlBase) => {
            var _a;
            return await this.__http.sendPost({
                path: `/meshes/${meshId}/votes`,
                body: JSON.stringify({
                    deviceId: (_a = this.__config.credentials) === null || _a === void 0 ? void 0 : _a.deviceId,
                    time: Date.now() / 1000,
                    url: (0, video_factory_1.raveVideoUrl)(video, urlBase),
                }),
            }, zod_1.default.any());
        };
        this.likeSkip = async (meshId, opinion, video, videoInstanceId, urlBase) => {
            const resp = await this.__http.sendPut({
                path: `/meshes/${meshId}/likeskip`,
                body: JSON.stringify({
                    opinion,
                    url: (0, video_factory_1.raveVideoUrl)(video, urlBase),
                    videoInstanceId,
                }),
            }, zod_1.default.any());
            return !!(resp === null || resp === void 0 ? void 0 : resp.success);
        };
        this.removeOpinion = async (meshId, opinion, video, videoInstanceId, urlBase) => {
            const query = new URLSearchParams({
                url: (0, video_factory_1.raveVideoUrl)(video, urlBase),
                opinion,
            });
            if (videoInstanceId)
                query.set('videoInstanceId', videoInstanceId);
            const resp = await this.__http.sendDelete({ path: `/meshes/${meshId}/likeskip?${query.toString()}` }, zod_1.default.any());
            return !!(resp === null || resp === void 0 ? void 0 : resp.success);
        };
        this.resume = async (meshId) => {
            const mesh = await this.get(meshId);
            if (mesh.data.currentState === 'play')
                return mesh;
            return await this.setState(meshId, 'PLAY', Math.floor(mesh.data.position));
        };
        this.queueInsert = async (meshId, item, position = -1, urlBase) => {
            const entry = {
                duration: String(Math.max(0, Math.floor(item.durationSeconds))),
                isLive: !!item.isLive,
                provider: 'YOUTUBE',
                replaceable: !!item.replaceable,
                thumbnail: item.thumbnail,
                title: item.title,
                url: (0, video_factory_1.raveVideoUrl)(item.video, urlBase),
                viewCount: '0',
            };
            if (item.author !== undefined)
                entry.author = item.author;
            return await this.__http.sendPost({
                path: '/users/self/queues/insert',
                body: JSON.stringify({ items: [entry], meshId, position }),
            }, zod_1.default.any());
        };
        this.__config = config;
        this.__http = http;
        this.__account = account;
    }
}
exports.MeshFactory = MeshFactory;

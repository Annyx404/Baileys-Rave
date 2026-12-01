"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserFactory = void 0;
const zod_1 = require("zod");
const cryptography_1 = require("../utils/cryptography");
const responses_1 = require("../schemas/responses");
class UserFactory {
    constructor(http, config = {}) {
        this.__friendshipRequests = async (body) => {
            return await this.__http.sendPost({
                path: `/friendships`,
                body,
            }, responses_1.FriendshipSchema);
        };
        this.__friendshipDelete = async (path) => {
            return await this.__http.sendDelete({
                path,
            }, responses_1.GetSuccessSchema);
        };
        this.get = async (userId) => {
            return await this.__http.sendGet({
                path: `/profiles/${userId}?exclude=false&clientVersion=1`,
            }, responses_1.GetUserSchema);
        };
        this.getFriends = async (limit = 24) => {
            return (await this.__http.sendGet({
                path: `/friendships?limit=${limit}`,
            }, responses_1.GetFriendsSchema)).data;
        };
        this.sendFriendship = async (userId) => {
            return await this.__friendshipRequests(JSON.stringify({ id: userId }));
        };
        this.acceptFriendship = async (userId) => {
            return await this.__friendshipRequests(JSON.stringify({ id: userId, state: 'friends' }));
        };
        this.declineFriendship = async (userId) => {
            return await this.__friendshipRequests(JSON.stringify({ id: userId, state: 'notfriends' }));
        };
        this.deleteFriendship = async (userId) => (await this.__friendshipDelete(`/friendships?id=${userId}`)).success;
        this.deleteFriend = async (userId) => (await this.__friendshipDelete(`/friendships/unfriend?id=${userId}`))
            .success;
        this.edit = async (builder) => {
            return await this.__http.sendPut({
                path: '/users/self',
                body: JSON.stringify(builder),
            }, responses_1.EditProfileSchema);
        };
        this.hideLocation = async (hide = true) => {
            const resp = await this.__http.sendPost({
                path: '/users/self/location',
                body: JSON.stringify({ hideLocation: hide }),
            }, (0, zod_1.any)());
            return !!(resp === null || resp === void 0 ? void 0 : resp.success);
        };
        this.updateProfile = async (userId, changes) => {
            var _a;
            const current = await this.__http.sendGet({ path: `/profiles/${userId}?exclude=false&clientVersion=1` }, (0, zod_1.any)());
            const p = (_a = current === null || current === void 0 ? void 0 : current.data) === null || _a === void 0 ? void 0 : _a.profile;
            if (!p)
                throw new Error('Perfil não encontrado na resposta do servidor');
            const profile = {
                avatar: p.avatar,
                country: p.country,
                globalHideMature: p.globalHideMature,
                handle: p.handle,
                metadata: p.metadata,
                name: p.name,
                state: p.state,
            };
            for (const [key, value] of Object.entries(changes)) {
                if (value !== undefined)
                    profile[key] = value;
            }
            return await this.__http.sendPut({
                path: '/profiles',
                body: JSON.stringify({ profile, exclude: false, clientVersion: 1 }),
            }, (0, zod_1.any)());
        };
        this.getMany = async (userIds, includeOnline = true) => {
            var _a, _b, _c;
            const ids = (Array.isArray(userIds) ? userIds : [userIds]).map(Number);
            const resp = await this.__http.sendPost({
                path: '/users/list',
                body: JSON.stringify({
                    deviceId: (_b = (_a = this.__config) === null || _a === void 0 ? void 0 : _a.credentials) === null || _b === void 0 ? void 0 : _b.deviceId,
                    ids,
                    includeOnline,
                }),
            }, (0, zod_1.any)());
            return (_c = resp === null || resp === void 0 ? void 0 : resp.data) !== null && _c !== void 0 ? _c : [];
        };
        this.getFriendRequests = async () => {
            const resp = await this.__http.sendGet({ path: '/friendships/requests?state=pendingactionable' }, (0, zod_1.any)());
            return Array.isArray(resp === null || resp === void 0 ? void 0 : resp.data) ? resp.data : [];
        };
        this.__perfilCompleto = async (userId) => {
            var _a;
            const resp = await this.__http.sendGet({ path: `/profiles/${userId}?exclude=false&clientVersion=1` }, (0, zod_1.any)());
            return (_a = resp === null || resp === void 0 ? void 0 : resp.data) !== null && _a !== void 0 ? _a : {};
        };
        this.setBio = async (userId, bio) => {
            var _a, _b;
            const atual = await this.__perfilCompleto(userId);
            const metadata = (_b = (_a = atual === null || atual === void 0 ? void 0 : atual.bio) === null || _a === void 0 ? void 0 : _a.metadata) !== null && _b !== void 0 ? _b : { position: 1, privacy: 'public' };
            return await this.__http.sendPut({
                path: '/profiles',
                body: JSON.stringify({
                    bio: { bio, metadata },
                    exclude: false,
                    clientVersion: 1,
                }),
            }, (0, zod_1.any)());
        };
        this.setDisplayName = async (userId, displayName) => {
            const resp = await this.__http.sendPut({
                path: '/users/self',
                body: JSON.stringify({ displayName }),
            }, responses_1.EditProfileSchema);
            try {
                await this.updateProfile(userId, { name: displayName });
            }
            catch (_a) { }
            return resp;
        };
        this.setOnlineVisible = async (userId, visible) => {
            var _a;
            const atual = await this.__perfilCompleto(userId);
            const statistics = atual === null || atual === void 0 ? void 0 : atual.statistics;
            if (!statistics || typeof statistics !== 'object') {
                throw new Error('O perfil não trouxe as estatísticas');
            }
            return await this.__http.sendPut({
                path: '/profiles',
                body: JSON.stringify({
                    statistics: Object.assign(Object.assign({}, statistics), { isOnline: Object.assign(Object.assign({}, ((_a = statistics.isOnline) !== null && _a !== void 0 ? _a : { value: true })), { privacy: visible ? 'public' : 'private' }) }),
                    exclude: false,
                    clientVersion: 1,
                }),
            }, (0, zod_1.any)());
        };
        this.getAvatarUpload = async (mime = 'image/jpeg') => {
            return await this.__http.sendPost({
                path: '/users/self/avatar/upload',
                body: JSON.stringify({ mime }),
            }, responses_1.GetAvatarUploadSchema);
        };
        this.uploadOnUrl = async (uploadUrl, image, mime = 'image/jpeg') => {
            return await this.__http.sendRaw({
                path: uploadUrl,
                method: 'PUT',
                body: image,
                headers: {
                    'Content-Type': mime,
                },
            }, (0, zod_1.any)());
        };
        this.uploadAvatar = async (image, mime = 'image/jpeg') => {
            const { data } = await this.getAvatarUpload(mime);
            await this.uploadOnUrl(data.uploadUrl, image, mime);
            return data.uploadUrl;
        };
        this.setAvatar = async (image, mime = 'image/jpeg', aspectRatio = '1.00', contentHash) => {
            const displayAvatar = await this.uploadAvatar(image, mime);
            return await this.__http.sendPut({
                path: '/users/self',
                body: JSON.stringify({
                    aspectRatio,
                    contentHash: contentHash !== null && contentHash !== void 0 ? contentHash : (0, cryptography_1.contentHashOf)(image),
                    displayAvatar,
                }),
            }, responses_1.EditProfileSchema);
        };
        this.getGallery = async (userId) => {
            var _a, _b, _c, _d;
            const resp = await this.__http.sendGet({ path: `/profiles/${userId}?exclude=false&clientVersion=1` }, (0, zod_1.any)());
            const gallery = (_b = (_a = resp === null || resp === void 0 ? void 0 : resp.data) === null || _a === void 0 ? void 0 : _a.gallery) !== null && _b !== void 0 ? _b : (_d = (_c = resp === null || resp === void 0 ? void 0 : resp.data) === null || _c === void 0 ? void 0 : _c.profile) === null || _d === void 0 ? void 0 : _d.gallery;
            return Array.isArray(gallery) ? gallery : [];
        };
        this.addGalleryItem = async (image, mime = 'image/jpeg', aspectRatio = '1.00', contentHash) => {
            var _a;
            const galleryItem = await this.uploadAvatar(image, mime);
            const resp = await this.__http.sendPut({
                path: '/profiles/gallery',
                body: JSON.stringify({
                    aspectRatio,
                    contentHash: contentHash !== null && contentHash !== void 0 ? contentHash : (0, cryptography_1.contentHashOf)(image),
                    galleryItem,
                }),
            }, (0, zod_1.any)());
            return (_a = resp === null || resp === void 0 ? void 0 : resp.data) !== null && _a !== void 0 ? _a : null;
        };
        this.deleteGalleryItem = async (itemId) => {
            const resp = await this.__http.sendDelete({ path: `/profiles/gallery/${itemId}` }, (0, zod_1.any)());
            return (resp === null || resp === void 0 ? void 0 : resp.success) !== false;
        };
        this.__http = http;
        this.__config = config;
    }
}
exports.UserFactory = UserFactory;

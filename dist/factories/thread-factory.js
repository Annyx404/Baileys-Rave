"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThreadFactory = void 0;
const crypto_1 = require("crypto");
const responses_1 = require("../schemas/responses");
class ThreadFactory {
    constructor(http) {
        this.getMany = async () => {
            return (await this.__http.sendWeMeshGet({
                path: '/dms',
            }, responses_1.GetThreadsSchema)).data;
        };
        this.create = async (userId) => {
            return (await this.__http.sendWeMeshPost({
                path: '/dms/thread',
                body: JSON.stringify({
                    targetUserId: userId,
                }),
            }, responses_1.GetThreadSchema)).data;
        };
        this.sendMessage = async (threadId, content) => {
            const messageId = (0, crypto_1.randomUUID)();
            return await this.__http.sendWeMeshPost({
                path: `/dms/thread/${threadId}`,
                body: JSON.stringify({
                    correlateId: messageId,
                    messageBody: {
                        chat: content,
                        detected_lang: 'ru',
                        id: messageId,
                        translations: {
                            ru: content,
                        },
                    },
                    messageType: 'MESSAGE',
                }),
            }, responses_1.SendMessageSchema);
        };
        this.__http = http;
    }
}
exports.ThreadFactory = ThreadFactory;

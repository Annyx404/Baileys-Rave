"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeshSocket = void 0;
const ws_1 = require("ws");
const crypto_1 = require("crypto");
const constants_1 = require("../constants");
const logger_1 = require("../utils/logger");
const socks_proxy_agent_1 = require("socks-proxy-agent");
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ECHO_TIMEOUT = 8000;
class MeshSocket {
    constructor(config) {
        this.__lastActivity = Date.now();
        this.__pending = new Map();
        this.__echoes = new Map();
        this.__touch = () => {
            this.__lastActivity = Date.now();
        };
        this.__startHeartbeat = () => {
            var _a, _b;
            this.__stopHeartbeat();
            this.__heartbeat = setInterval(() => {
                if (this.__websocket.readyState !== ws_1.WebSocket.OPEN) {
                    this.__stopHeartbeat();
                    return;
                }
                if (Date.now() - this.__lastActivity > constants_1.SOCKET_DEAD_TIMEOUT) {
                    logger_1.LOGGER.warn({ url: this.__url }, 'WebSocket sem resposta, derrubando');
                    this.terminate();
                    return;
                }
                try {
                    this.__pingServer();
                    this.__websocket.ping();
                }
                catch (_a) { }
            }, constants_1.SOCKET_PING_DELAY);
            (_b = (_a = this.__heartbeat).unref) === null || _b === void 0 ? void 0 : _b.call(_a);
        };
        this.__stopHeartbeat = () => {
            if (this.__heartbeat)
                clearInterval(this.__heartbeat);
            this.__heartbeat = undefined;
        };
        this.__send = (data) => {
            logger_1.LOGGER.info({ url: this.__url, data }, 'Enviando dados');
            this.__websocket.send(data);
        };
        this.__sendFullyJoined = () => {
            this.__send(JSON.stringify({
                data: {},
                id: 1207144,
                method: 'fullyJoined',
                request: true,
            }));
        };
        this.__pingServer = () => {
            this.__send(JSON.stringify({
                data: {},
                id: 8841449,
                method: 'clientPing',
                request: true,
            }));
        };
        this.__onResponse = (raw) => {
            if (this.__pending.size === 0)
                return;
            let msg;
            try {
                msg = JSON.parse(String(raw));
            }
            catch (_a) {
                return;
            }
            if (!msg || typeof msg !== 'object')
                return;
            const isResponse = msg.response === true ||
                (msg.method === undefined && msg.id !== undefined && 'ok' in msg);
            if (!isResponse)
                return;
            const done = this.__pending.get(msg.id);
            if (!done)
                return;
            this.__pending.delete(msg.id);
            done({
                ok: msg.ok !== false,
                data: msg.data,
                errorCode: msg.errorCode,
                errorReason: msg.errorReason,
            });
        };
        this.__onChatEcho = (raw) => {
            if (this.__echoes.size === 0)
                return;
            let msg;
            try {
                msg = JSON.parse(String(raw));
            }
            catch (_a) {
                return;
            }
            if (!msg || msg.method !== 'chatMessage')
                return;
            const data = msg.data;
            if (!data || typeof data !== 'object')
                return;
            const from = typeof data.from === 'string' ? data.from : null;
            if (from && from !== this.__peerId)
                return;
            const echoId = typeof data.id === 'string' ? data.id : null;
            if (echoId) {
                const exact = this.__echoes.get(echoId);
                if (exact) {
                    this.__echoes.delete(echoId);
                    exact.done(echoId);
                    return;
                }
            }
            const chat = typeof data.chat === 'string' ? data.chat : '';
            if (!chat)
                return;
            for (const [key, waiter] of this.__echoes) {
                if (!waiter.text || waiter.text !== chat)
                    continue;
                this.__echoes.delete(key);
                waiter.done(echoId || key);
                return;
            }
        };
        this.__findInstanceId = (node, depth = 0) => {
            if (!node || typeof node !== 'object' || depth > 6)
                return undefined;
            const entries = Object.entries(node);
            for (const [key, value] of entries) {
                if (!/instance/i.test(key))
                    continue;
                if (typeof value === 'string' && UUID_RE.test(value))
                    return value;
                if (value && typeof value === 'object') {
                    for (const inner of Object.values(value)) {
                        if (typeof inner === 'string' && UUID_RE.test(inner))
                            return inner;
                    }
                }
            }
            for (const [, value] of entries) {
                if (value && typeof value === 'object') {
                    const found = this.__findInstanceId(value, depth + 1);
                    if (found)
                        return found;
                }
            }
            return undefined;
        };
        this.__onStateMessage = (raw) => {
            var _a, _b, _c;
            let msg;
            try {
                msg = JSON.parse(String(raw));
            }
            catch (_d) {
                return;
            }
            if (!msg || msg.method !== 'stateMessage')
                return;
            let inner = (_a = msg.data) === null || _a === void 0 ? void 0 : _a.message;
            if (typeof inner === 'string') {
                try {
                    inner = JSON.parse(inner);
                }
                catch (_e) {
                    return;
                }
            }
            if (!inner || typeof inner !== 'object')
                return;
            const state = (_c = (_b = inner.mesh_state) !== null && _b !== void 0 ? _b : inner.meshState) !== null && _c !== void 0 ? _c : inner;
            if (!state || typeof state !== 'object')
                return;
            this.__meshState = state;
            const instanceId = this.__findInstanceId(state);
            if (instanceId)
                this.__videoInstanceId = instanceId;
        };
        this.__flushPending = (errorCode) => {
            const waiting = Array.from(this.__pending.values());
            this.__pending.clear();
            for (const done of waiting) {
                done({ ok: false, errorCode, errorReason: 'socket closed' });
            }
        };
        this.__flushEchoes = () => {
            const waiting = Array.from(this.__echoes.values());
            this.__echoes.clear();
            for (const waiter of waiting)
                waiter.done(null);
        };
        this.__newId = () => {
            let id;
            do {
                id = Math.floor(Math.random() * 9999999) + 1;
            } while (this.__pending.has(id));
            return id;
        };
        this.__requestRaw = (payload, timeoutMs) => new Promise((resolve) => {
            if (!this.isOpen) {
                resolve({ ok: false, errorCode: 'not_open', errorReason: 'socket not open' });
                return;
            }
            const id = this.__newId();
            const timer = setTimeout(() => {
                this.__pending.delete(id);
                resolve({ ok: false, timedOut: true, errorCode: 'timeout' });
            }, timeoutMs);
            this.__pending.set(id, (r) => {
                clearTimeout(timer);
                resolve(r);
            });
            if (!this.send(Object.assign(Object.assign({}, payload), { id }))) {
                clearTimeout(timer);
                this.__pending.delete(id);
                resolve({ ok: false, errorCode: 'send_failed' });
            }
        });
        this.send = (payload) => {
            if (!this.isOpen)
                return false;
            try {
                this.__send(JSON.stringify(payload));
                return true;
            }
            catch (_a) {
                return false;
            }
        };
        this.notify = (method, data = {}) => this.send({ data, method, notification: true });
        this.request = (method, data = {}, timeoutMs = 10000) => this.__requestRaw({ data, method, request: true }, timeoutMs);
        this.__chatData = (options) => {
            var _a, _b, _c, _d, _e;
            const text = (_a = options.text) !== null && _a !== void 0 ? _a : '';
            const lang = (_b = options.lang) !== null && _b !== void 0 ? _b : constants_1.DEFAULT_LANGUAGE;
            const messageId = (_c = options.id) !== null && _c !== void 0 ? _c : (0, crypto_1.randomUUID)();
            const data = {
                chat: text,
                detected_lang: lang,
                id: messageId,
                translations: { [lang]: text },
            };
            if (options.replyTo)
                data.reply = options.replyTo;
            const media = ((_d = options.media) !== null && _d !== void 0 ? _d : []).map((m, index) => ({
                index,
                mime: m.mime,
                url: m.url,
                isExplicit: !!m.isExplicit,
            }));
            if (media.length > 0)
                data.media = media;
            const mentions = ((_e = options.mentions) !== null && _e !== void 0 ? _e : [])
                .filter((m) => m && m.id != null && m.handle)
                .map((m) => ({ handle: String(m.handle), id: Number(m.id) }));
            if (mentions.length > 0)
                data.user_metas = mentions;
            return { messageId, data };
        };
        this.waitForEcho = (messageId, text = '', timeoutMs = ECHO_TIMEOUT) => new Promise((resolve) => {
            var _a;
            const timer = setTimeout(() => {
                this.__echoes.delete(messageId);
                resolve(null);
            }, timeoutMs);
            (_a = timer.unref) === null || _a === void 0 ? void 0 : _a.call(timer);
            this.__echoes.set(messageId, {
                text,
                done: (echoId) => {
                    clearTimeout(timer);
                    resolve(echoId);
                },
            });
        });
        this.sendChat = (options) => {
            const { messageId, data } = this.__chatData(options);
            const ok = this.send({
                data,
                method: 'chatMessage',
                notification: true,
            });
            return ok ? messageId : null;
        };
        this.sendChatAndWait = async (options, timeoutMs = ECHO_TIMEOUT) => {
            var _a;
            const { messageId, data } = this.__chatData(options);
            const espera = this.waitForEcho(messageId, String((_a = options.text) !== null && _a !== void 0 ? _a : ''), timeoutMs);
            if (!this.send({ data, method: 'chatMessage', notification: true })) {
                return { ok: false, errorCode: 'send_failed', messageId };
            }
            const echoId = await espera;
            if (!echoId) {
                return {
                    ok: false,
                    timedOut: true,
                    errorCode: 'no_echo',
                    errorReason: 'a sala não devolveu a mensagem',
                    messageId,
                };
            }
            return { ok: true, messageId, echoId };
        };
        this.__reactionData = (messageId, emoji, clear) => ({
            chat: '',
            clear,
            detected_lang: null,
            emoji,
            id: (0, crypto_1.randomUUID)(),
            links: [],
            media: [],
            reaction: messageId,
            reply: null,
            translations: null,
            user_metas: null,
        });
        this.sendReaction = (messageId, emoji) => {
            const data = this.__reactionData(messageId, emoji, null);
            const ok = this.send({ data, method: 'chatMessage', notification: true });
            return ok ? data.id : null;
        };
        this.removeReaction = (messageId, emoji) => {
            const data = this.__reactionData(messageId, emoji, true);
            const ok = this.send({ data, method: 'chatMessage', notification: true });
            return ok ? data.id : null;
        };
        this.sendTyping = (isTyping) => this.notify(isTyping ? 'typing' : 'typing_stop');
        this.onopen = (handler) => {
            this.__websocket.onopen = handler;
        };
        this.onclose = (handler) => {
            this.__websocket.on('close', handler);
        };
        this.onerror = (handler) => {
            this.__websocket.on('error', handler);
        };
        this.onmessage = (handler) => {
            this.__websocket.on('message', handler);
        };
        this.sendMessage = (content, lang = constants_1.DEFAULT_LANGUAGE) => {
            const { data } = this.__chatData({ text: content, lang });
            this.__send(JSON.stringify({
                data,
                method: 'chatMessage',
                notification: true,
            }));
        };
        this.terminate = () => {
            this.__stopHeartbeat();
            this.__websocket.terminate();
        };
        this.leave = () => {
            this.__stopHeartbeat();
            this.__websocket.close();
        };
        this.__config = config;
        this.__peerId = `${this.__config.userId}_${this.__config.credentials.deviceId}`;
        this.__url = `wss://${this.__config.server}/?roomId=${this.__config.meshId}&peerId=${this.__peerId}`;
        this.__websocket = new ws_1.WebSocket(this.__url, 'protoo', {
            rejectUnauthorized: false,
            perMessageDeflate: false,
            headers: {
                authorization: `Bearer ${this.__config.credentials.token}`,
                'API-Version': '4',
                'User-Agent': 'okhttp/5.1.0',
                'Accept-Encoding': 'gzip',
            },
            agent: this.__config.proxy
                ? new socks_proxy_agent_1.SocksProxyAgent(this.__config.proxy)
                : undefined,
        });
        this.__websocket.on('error', (error) => {
            logger_1.LOGGER.error({ url: this.__url, error: error === null || error === void 0 ? void 0 : error.message }, 'Erro no WebSocket');
        });
        this.__websocket.on('open', () => {
            logger_1.LOGGER.info({ url: this.__url }, 'WebSocket aberto');
            this.__touch();
            this.__sendFullyJoined();
            this.__startHeartbeat();
        });
        this.__websocket.on('message', this.__touch);
        this.__websocket.on('message', this.__onResponse);
        this.__websocket.on('message', this.__onChatEcho);
        this.__websocket.on('message', this.__onStateMessage);
        this.__websocket.on('pong', this.__touch);
        this.__websocket.on('close', () => {
            logger_1.LOGGER.info({ url: this.__url }, 'WebSocket fechado');
            this.__stopHeartbeat();
            this.__flushPending('closed');
            this.__flushEchoes();
        });
    }
    get isOpen() {
        return this.__websocket.readyState === ws_1.WebSocket.OPEN;
    }
    get peerId() {
        return this.__peerId;
    }
    get lastActivityAt() {
        return this.__lastActivity;
    }
    get videoInstanceId() {
        return this.__videoInstanceId;
    }
    get meshState() {
        return this.__meshState;
    }
}
exports.MeshSocket = MeshSocket;

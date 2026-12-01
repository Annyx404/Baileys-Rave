"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpWorkflow = void 0;
const undici_1 = require("undici");
const fetch_socks_1 = require("fetch-socks");
const constants_1 = require("../constants");
const cryptography_1 = require("../utils/cryptography");
const logger_1 = require("../utils/logger");
const utils_1 = require("../utils/utils");
const exceptions_1 = require("../utils/exceptions");
class HttpWorkflow {
    constructor() {
        this.__headers = Object.assign({}, constants_1.API_HEADERS);
        this.__weMeshHeaders = Object.assign({}, constants_1.API_HEADERS);
        this.__ssaid = (0, cryptography_1.generateSSAID)();
        this.__configureHeaders = (data, headers, host) => {
            const timestamp = Date.now().toString();
            return Object.assign(Object.assign({}, (headers || this.__headers)), { 'request-ts': timestamp, ssaid: this.__ssaid, Host: host || this.__headers.Host, 'request-hash': (0, cryptography_1.generateHash)(this.token, timestamp, data ? Buffer.byteLength(data, 'utf8') : 0) });
        };
        this.__handleResponse = async (statusCode, fullPath, body, schema) => {
            if (!(0, utils_1.isOk)(statusCode)) {
                logger_1.LOGGER.child({ path: fullPath }).error(statusCode);
                exceptions_1.APIException.throw(statusCode);
            }
            const response = await body.text();
            logger_1.LOGGER.child({ path: fullPath }).info(statusCode);
            let parsed;
            try {
                parsed = JSON.parse(response);
            }
            catch (_a) {
                return response;
            }
            try {
                return schema.parse(parsed);
            }
            catch (_b) {
                logger_1.LOGGER.child({ path: fullPath }).warn('Falha na validação do schema, retornando JSON sem validação');
                return parsed;
            }
        };
        this.__sendDataRequest = async (method, config, schema) => {
            var _a;
            const baseUrl = config.baseUrl || constants_1.API_URL;
            const { statusCode, body } = await (0, undici_1.request)(`${baseUrl}${config.path}`, {
                method,
                headers: this.__configureHeaders(config.body, config.headers, (_a = config.baseUrl) === null || _a === void 0 ? void 0 : _a.slice(8)),
                body: config.body,
                dispatcher: this.__currentDispatcher || constants_1.GLOBAL_DISPATCHER,
            });
            return await this.__handleResponse(statusCode, `${baseUrl}${config.path}`, body, schema);
        };
        this.offDispatcher = () => {
            this.__currentDispatcher = undefined;
        };
        this.sendGetDelete = async (method, config, schema) => {
            const baseUrl = config.baseUrl || constants_1.API_URL;
            const { statusCode, body } = await (0, undici_1.request)(`${baseUrl}${config.path}`, {
                method,
                headers: this.__configureHeaders(undefined, config.headers),
                dispatcher: this.__currentDispatcher || constants_1.GLOBAL_DISPATCHER,
            });
            return await this.__handleResponse(statusCode, `${baseUrl}${config.path}`, body, schema);
        };
        this.sendGet = async (config, schema) => {
            return await this.sendGetDelete('GET', config, schema);
        };
        this.sendDelete = async (config, schema) => {
            return await this.sendGetDelete('DELETE', config, schema);
        };
        this.sendPost = async (config, schema) => {
            return await this.__sendDataRequest('POST', config, schema);
        };
        this.sendPut = async (config, schema) => {
            return await this.__sendDataRequest('PUT', config, schema);
        };
        this.sendWeMeshGet = async (config, schema) => {
            return await this.sendGet(Object.assign(Object.assign({}, config), { baseUrl: constants_1.WE_MESH_API_URL, headers: this.__weMeshHeaders }), schema);
        };
        this.sendWeMeshPost = async (config, schema) => {
            return await this.__sendDataRequest('POST', Object.assign(Object.assign({}, config), { baseUrl: constants_1.WE_MESH_API_URL, headers: this.__weMeshHeaders }), schema);
        };
        this.sendRaw = async (config, schema) => {
            const { statusCode, body } = await (0, undici_1.request)(config.path, {
                headers: config.headers,
                method: config.method,
                body: config.body,
                dispatcher: this.__currentDispatcher || constants_1.GLOBAL_DISPATCHER,
            });
            return await this.__handleResponse(statusCode, config.path, body, schema);
        };
    }
    get token() {
        return this.__headers.Authorization.slice(7, this.__headers.Authorization.length);
    }
    get weMeshToken() {
        return this.__weMeshHeaders.Authorization.slice(7, this.__weMeshHeaders.Authorization.length);
    }
    get proxy() {
        return this.__currentProxy;
    }
    set token(token) {
        this.__headers.Authorization = `Bearer ${token}`;
    }
    set weMeshToken(token) {
        this.__weMeshHeaders.Authorization = `Bearer ${token}`;
    }
    get ssaid() {
        return this.__ssaid;
    }
    set ssaid(ssaid) {
        if (ssaid)
            this.__ssaid = ssaid;
    }
    set popHeaders(key) {
        delete this.__headers[key];
    }
    setProxy(rawProxy, socksProxy) {
        if (this.__currentDispatcher)
            this.__currentDispatcher.close();
        this.__currentProxy = rawProxy;
        this.__currentDispatcher = (0, fetch_socks_1.socksDispatcher)(socksProxy, {
            connect: {
                rejectUnauthorized: false,
            },
        });
        logger_1.LOGGER.info({ proxy: rawProxy }, 'Proxy configurado');
    }
}
exports.HttpWorkflow = HttpWorkflow;

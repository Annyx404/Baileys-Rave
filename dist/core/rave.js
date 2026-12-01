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
exports.Rave = void 0;
const zod_1 = require("zod");
const auth_factory_1 = require("../factories/auth-factory");
const mesh_factory_1 = require("../factories/mesh-factory");
const user_factory_1 = require("../factories/user-factory");
const logger_1 = __importStar(require("../utils/logger"));
const httpworkflow_1 = require("./httpworkflow");
const thread_factory_1 = require("../factories/thread-factory");
const video_factory_1 = require("../factories/video-factory");
const disney_factory_1 = require("../factories/disney-factory");
const constants_1 = require("../constants");
const utils_1 = require("../utils/utils");
class Rave {
    constructor(config = {}) {
        this.offProxy = () => {
            this.__http.offDispatcher();
        };
        this.proxyIsAlive = async () => {
            try {
                await this.__http.sendRaw({
                    path: constants_1.API_URL,
                    method: 'GET',
                }, zod_1.z.string());
            }
            catch (_a) {
                return false;
            }
            return true;
        };
        this.__config = config;
        this.__http = new httpworkflow_1.HttpWorkflow();
        (0, logger_1.default)(!!config.enableLogging);
    }
    get token() {
        return this.__http.token;
    }
    get JWT() {
        return this.__http.weMeshToken;
    }
    get auth() {
        if (!this.__authFactory)
            return (this.__authFactory = new auth_factory_1.AuthFactory(this.__config, this.__http));
        return this.__authFactory;
    }
    get account() {
        var _a, _b;
        const account = ((_a = this.__config) === null || _a === void 0 ? void 0 : _a.account) || ((_b = this.__authFactory) === null || _b === void 0 ? void 0 : _b.account);
        if (!account) {
            throw new Error('Conta não encontrada');
        }
        return account;
    }
    get user() {
        if (!this.__userFactory)
            return (this.__userFactory = new user_factory_1.UserFactory(this.__http, this.__config));
        return this.__userFactory;
    }
    get mesh() {
        if (!this.__meshFactory)
            return (this.__meshFactory = new mesh_factory_1.MeshFactory(this.__config, this.__http, this.account));
        return this.__meshFactory;
    }
    get thread() {
        if (!this.__threadFactory)
            return (this.__threadFactory = new thread_factory_1.ThreadFactory(this.__http));
        return this.__threadFactory;
    }
    get video() {
        if (!this.__videoFactory)
            return (this.__videoFactory = new video_factory_1.VideoFactory(this.__http));
        return this.__videoFactory;
    }
    get disney() {
        if (!this.__disneyFactory)
            return (this.__disneyFactory = new disney_factory_1.DisneyFactory());
        return this.__disneyFactory;
    }
    get proxy() {
        return this.__http.proxy;
    }
    set proxy(proxy) {
        try {
            this.__http.setProxy(proxy, (0, utils_1.validateProxy)(proxy));
        }
        catch (_a) {
            logger_1.LOGGER.error({ proxy }, 'Proxy inválido');
        }
    }
}
exports.Rave = Rave;

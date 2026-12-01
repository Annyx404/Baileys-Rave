"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthFactory = void 0;
const constants_1 = require("../constants");
const responses_1 = require("../schemas/responses");
const cryptography_1 = require("../utils/cryptography");
const exceptions_1 = require("../utils/exceptions");
class AuthFactory {
    constructor(config = {}, http) {
        this.__authenticator = async (stateId, action, name = (0, cryptography_1.generateToken)(), deviceId = (0, cryptography_1.generateToken)(), language = constants_1.DEFAULT_LANGUAGE) => {
            var _a;
            const state = await this.checkRegisterState(stateId);
            if (!state.authenticated) {
                exceptions_1.APIException.throw(401);
            }
            const userCredentials = await this.parseUserCredentials(state.oauth.idToken, state.user.email);
            const { data } = await this.mojoLogin(state.user.email, userCredentials.objectId, userCredentials.sessionToken, name, deviceId, language);
            if (action == 'REGISTER')
                this.__http.popHeaders = 'Authorization';
            return responses_1.AuthenticateSchema.parse({
                isNewUser: !!(data === null || data === void 0 ? void 0 : data.newUser),
                email: (_a = state.user) === null || _a === void 0 ? void 0 : _a.email,
                username: userCredentials.username,
                deviceId: deviceId,
                token: userCredentials.sessionToken.slice(2, userCredentials.sessionToken.length),
            });
        };
        this.getAccount = async () => {
            var _a, _b;
            const { data } = await this.__http.sendPost({
                path: '/auth/login',
                body: JSON.stringify({
                    adId: constants_1.PATCHED_DEVICE.adId,
                    carrierCountry: constants_1.DEFAULT_LANGUAGE.toUpperCase(),
                    deviceId: (_b = (_a = this.__config) === null || _a === void 0 ? void 0 : _a.credentials) === null || _b === void 0 ? void 0 : _b.deviceId,
                    lang: constants_1.DEFAULT_LANGUAGE,
                    storeCountry: constants_1.DEFAULT_LANGUAGE.toUpperCase(),
                }),
            }, responses_1.GetAccountSchema);
            this.__config = Object.assign(Object.assign({}, this.__config), { account: data });
            return this.__config.account;
        };
        this.refreshJWT = async (deviceId) => {
            var _a, _b;
            const { data } = await this.__http.sendGet({
                path: `/users/self/validateMe?deviceId=${deviceId || ((_b = (_a = this.__config) === null || _a === void 0 ? void 0 : _a.credentials) === null || _b === void 0 ? void 0 : _b.deviceId)}`,
            }, responses_1.ValidateMeSchema);
            this.__http.weMeshToken = data;
            return data;
        };
        this.authenticate = async (token, deviceId) => {
            this.__config.credentials = Object.assign(Object.assign({}, this.__config.credentials), { token,
                deviceId });
            this.__http.token = token;
            this.__http.ssaid = (0, cryptography_1.ssaidFromDeviceId)(deviceId);
            const account = await this.getAccount();
            await this.refreshJWT(deviceId);
            return account;
        };
        this.sendMagicLink = async (email, language = constants_1.DEFAULT_LANGUAGE) => {
            return await this.__http.sendRaw({
                method: 'POST',
                path: `${constants_1.MOJO_AUTH_URL}/users/magiclink?language=${language}&redirect_url=https://rave.watch/mojoauth`,
                body: JSON.stringify({ email }),
                headers: constants_1.MOJO_AUTH_HEADERS,
            }, responses_1.SendMagicLinkSchema);
        };
        this.checkRegisterState = async (stateId) => {
            return await this.__http.sendRaw({
                method: 'GET',
                path: `${constants_1.MOJO_AUTH_URL}/users/status?state_id=${stateId}`,
                headers: constants_1.MOJO_AUTH_HEADERS,
            }, responses_1.CheckRegisterStateSchema);
        };
        this.parseUserCredentials = async (idToken, email) => {
            return await this.__http.sendRaw({
                method: 'POST',
                headers: constants_1.PARSE_USERS_HEADERS,
                path: `${constants_1.PARSE_API_URL}/parse/users`,
                body: JSON.stringify({
                    authData: {
                        mojo: {
                            id_token: idToken,
                            id: email,
                        },
                    },
                }),
            }, responses_1.ParseUserCredentialsSchema);
        };
        this.mojoLogin = async (email, parseId, parseToken, name, deviceId = (0, cryptography_1.generateToken)(), language = constants_1.DEFAULT_LANGUAGE) => {
            this.__http.token = parseToken.slice(2, parseToken.length);
            this.__config.credentials = {
                token: this.__http.token,
                deviceId,
            };
            this.__http.ssaid = (0, cryptography_1.ssaidFromDeviceId)(deviceId);
            return await this.__http.sendPost({
                path: '/auth2/mojo/login',
                body: JSON.stringify({
                    deviceId,
                    email,
                    name,
                    parseId,
                    parseToken,
                    lang: language,
                    platId: email,
                }),
            }, responses_1.MojoLoginSchema);
        };
        this.login = async (stateId, name, deviceId, language) => {
            return await this.__authenticator(stateId, 'LOGIN', name, deviceId, language);
        };
        this.register = async (stateId, name, deviceId, language) => {
            return await this.__authenticator(stateId, 'REGISTER', name, deviceId, language);
        };
        this.__config = config;
        this.__http = http;
    }
    get account() {
        return this.__config.account;
    }
}
exports.AuthFactory = AuthFactory;

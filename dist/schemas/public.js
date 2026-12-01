"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetManyMeshesSchema = exports.EditProfileBuilderSchema = exports.RaveConfigSchema = exports.CredentialsSchema = exports.SitesSchema = exports.AuthenticatorMethodSchema = exports.LanguagesSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const account_1 = require("./rave/account");
exports.LanguagesSchema = zod_1.default.enum([
    'en',
    'ru',
    'de',
    'fr',
    'es',
    'it',
    'pt',
    'ar',
    'pl',
    'nl',
    'uk',
]);
exports.AuthenticatorMethodSchema = zod_1.default.enum(['LOGIN', 'REGISTER']);
exports.SitesSchema = zod_1.default.enum(['Telegram']);
exports.CredentialsSchema = zod_1.default.object({
    token: zod_1.default.string(),
    deviceId: zod_1.default.string(),
});
exports.RaveConfigSchema = zod_1.default.object({
    credentials: zod_1.default
        .object(Object.assign({}, exports.CredentialsSchema.shape))
        .optional(),
    enableLogging: zod_1.default.boolean().optional(),
    account: account_1.AccountSchema.optional(),
});
exports.EditProfileBuilderSchema = zod_1.default.object({
    displayAvatar: zod_1.default.string().optional(),
    displayName: zod_1.default.string().optional(),
    handle: zod_1.default.string().optional(),
});
exports.GetManyMeshesSchema = zod_1.default.object({
    isPublic: zod_1.default.boolean().optional(),
    limit: zod_1.default.number().default(20),
    hasFriends: zod_1.default.boolean().optional(),
    local: zod_1.default.boolean().optional(),
    hasInvited: zod_1.default.boolean().optional(),
});

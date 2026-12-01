"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileSchema = exports.UserSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.UserSchema = zod_1.default.object({
    avatar: zod_1.default.string(),
    country: zod_1.default.string(),
    displayName: zod_1.default.string().optional(),
    handle: zod_1.default.string().optional(),
    id: zod_1.default.number(),
    lang: zod_1.default.string().optional(),
    lat: zod_1.default.number(),
    lng: zod_1.default.number(),
    name: zod_1.default.string(),
});
exports.ProfileSchema = exports.UserSchema.omit({
    id: true,
    lat: true,
    lng: true,
    lang: true,
});

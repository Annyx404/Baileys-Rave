"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeshSocketConfigSchema = exports.PagingSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const public_1 = require("./public");
exports.PagingSchema = zod_1.default
    .object({
    next: zod_1.default.string().optional(),
})
    .optional();
exports.MeshSocketConfigSchema = zod_1.default.object({
    meshId: zod_1.default.string(),
    server: zod_1.default.string(),
    userId: zod_1.default.number(),
    credentials: public_1.CredentialsSchema,
    proxy: zod_1.default.string().optional(),
});

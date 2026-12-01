"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RawRequestConfigSchema = exports.GetRequestConfigSchema = exports.PostRequestConfigSchema = void 0;
const zod_1 = require("zod");
exports.PostRequestConfigSchema = zod_1.z.object({
    path: zod_1.z.string().readonly(),
    baseUrl: zod_1.z.string().optional(),
    body: zod_1.z.string().readonly(),
    contentType: zod_1.z.string().optional(),
    headers: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).optional(),
});
exports.GetRequestConfigSchema = exports.PostRequestConfigSchema.omit({
    body: true,
});
exports.RawRequestConfigSchema = zod_1.z.object({
    method: zod_1.z.string(),
    headers: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).optional(),
    path: zod_1.z.string().readonly(),
    body: zod_1.z.union([zod_1.z.string(), zod_1.z.instanceof(Buffer)]).optional(),
});

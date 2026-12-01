"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APIErrorDataSchema = void 0;
const zod_1 = require("zod");
exports.APIErrorDataSchema = zod_1.z.object({
    message: zod_1.z.string(),
    name: zod_1.z.string().optional(),
});

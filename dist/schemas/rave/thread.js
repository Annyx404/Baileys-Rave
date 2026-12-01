"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThreadSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.ThreadSchema = zod_1.default.object({
    expiryMode: zod_1.default.number(),
    isFriend: zod_1.default.boolean(),
    myself: zod_1.default.number(),
    opposingUser: zod_1.default.number(),
    spokenLangs: zod_1.default.array(zod_1.default.string()),
    threadId: zod_1.default.string(),
});

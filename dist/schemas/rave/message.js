"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.MessageSchema = zod_1.default
    .object({
    chat: zod_1.default.string(),
    detected_lang: zod_1.default.string(),
    id: zod_1.default.string(),
    translations: zod_1.default.record(zod_1.default.string(), zod_1.default.string()),
})
    .transform((data) => {
    return {
        content: data.chat,
        detectedLang: data.detected_lang,
        id: data.id,
        translations: data.translations,
    };
});

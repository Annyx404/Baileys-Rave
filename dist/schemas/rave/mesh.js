"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeshSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.MeshSchema = zod_1.default.object({
    blurT: zod_1.default.boolean().optional(),
    category: zod_1.default.string(),
    channel: zod_1.default.number(),
    createdAt: zod_1.default.string(),
    currentState: zod_1.default.enum(['play', 'paus']),
    explicit: zod_1.default.boolean(),
    id: zod_1.default.string(),
    isFriend: zod_1.default.boolean(),
    isLocal: zod_1.default.boolean(),
    isPublic: zod_1.default.boolean(),
    kickMode: zod_1.default.string(),
    maturity: zod_1.default.string(),
    mediaUrl: zod_1.default.string(),
    originator: zod_1.default.number(),
    playMode: zod_1.default.string(),
    position: zod_1.default.number(),
    server: zod_1.default.string(),
    shareLink: zod_1.default.string(),
    thumbnails: zod_1.default
        .object({
        channel: zod_1.default.string().optional(),
        standard: zod_1.default.string().optional(),
        animated: zod_1.default.string().optional(),
        maxres: zod_1.default.string().optional(),
        medium: zod_1.default.string().optional(),
        default: zod_1.default.string().optional(),
        high: zod_1.default.string().optional(),
    })
        .optional(),
    time: zod_1.default.number(),
    videoAuthor: zod_1.default.string(),
    videoDuration: zod_1.default.number(),
    videoProvider: zod_1.default.string(),
    videoPublishedAt: zod_1.default.string(),
    videoThumbnail: zod_1.default.string(),
    videoTitle: zod_1.default.string(),
    videoUrl: zod_1.default.string(),
    vikiPass: zod_1.default.boolean(),
    voipMode: zod_1.default.string(),
});

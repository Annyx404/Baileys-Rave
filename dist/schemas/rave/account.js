"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const user_1 = require("./user");
exports.AccountSchema = zod_1.default.object(Object.assign(Object.assign({}, user_1.UserSchema.shape), { acceptDataPolicy: zod_1.default.number(), acceptPrivacy: zod_1.default.number(), acceptTos: zod_1.default.number(), acceptWebIndexing: zod_1.default.number(), gender: zod_1.default.string(), pornScore: zod_1.default.number(), userScore: zod_1.default.number(), yearOfBirth: zod_1.default.number() }));

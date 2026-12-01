"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOGGER = void 0;
const pino_1 = __importDefault(require("pino"));
const pino_pretty_1 = __importDefault(require("pino-pretty"));
const build = (enabled) => (0, pino_1.default)({
    enabled,
}, (0, pino_pretty_1.default)({
    colorize: true,
    sync: true,
}));
exports.LOGGER = build(false);
let configured = false;
const initLogger = (enableLogging) => {
    if (configured)
        return exports.LOGGER;
    configured = true;
    return (exports.LOGGER = build(enableLogging));
};
exports.default = initLogger;

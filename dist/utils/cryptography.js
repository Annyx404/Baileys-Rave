"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contentHashOf = exports.ssaidFromDeviceId = exports.generateSSAID = exports.generateToken = exports.generateHash = void 0;
const crypto_1 = require("crypto");
const constants_1 = require("../constants");
const generateHash = (token, timestamp, contentLength) => {
    const hash = (0, crypto_1.createHmac)('sha256', constants_1.HASH_SECRET)
        .update(`${timestamp}:${token}:${contentLength}`)
        .digest();
    return hash.toString('base64');
};
exports.generateHash = generateHash;
const generateToken = () => {
    return constants_1.UUID_PATTERN.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    }).replace(/-/g, '');
};
exports.generateToken = generateToken;
const generateSSAID = () => Array.from({ length: 16 }, () => constants_1.SYMBOLS[Math.floor(Math.random() * 16)]).join('');
exports.generateSSAID = generateSSAID;
const ssaidFromDeviceId = (deviceId) => (0, crypto_1.createHash)('sha256').update(String(deviceId)).digest('hex').slice(0, 16);
exports.ssaidFromDeviceId = ssaidFromDeviceId;
const contentHashOf = (data) => (0, crypto_1.createHash)('sha256').update(data).digest('hex');
exports.contentHashOf = contentHashOf;

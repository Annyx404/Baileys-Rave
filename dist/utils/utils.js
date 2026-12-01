"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateProxy = exports.parseMeshId = exports.matchMeshId = exports.isOk = void 0;
const isOk = (status) => status >= 200 && status < 303;
exports.isOk = isOk;
const matchMeshId = (text) => {
    var _a;
    return ((_a = text.match(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi)) === null || _a === void 0 ? void 0 : _a[0]) || '';
};
exports.matchMeshId = matchMeshId;
const parseMeshId = (text) => text.split('openRaveId=')[1];
exports.parseMeshId = parseMeshId;
const validateProxy = (proxy) => {
    const match = proxy.match(/socks([45])/);
    if (proxy.includes('@')) {
        const splittedPart = proxy.split('@');
        const [, userId, password] = splittedPart[0].split(':');
        const [host, port] = splittedPart[1].split(':');
        return {
            host,
            type: match ? Number(match[1]) : 5,
            port: Number(port),
            userId: userId.slice(2),
            password,
        };
    }
    const [host, port] = proxy.slice(9).split(':');
    return {
        host,
        type: match ? Number(match[1]) : 5,
        port: Number(port),
    };
};
exports.validateProxy = validateProxy;

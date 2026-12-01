"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APIException = void 0;
const constants_1 = require("../constants");
class APIException extends Error {
    constructor(code, data) {
        super(data.message);
        this.code = code;
        this.name = data.name || `BaileysRaveException.${code}`;
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, APIException);
        }
    }
    static get(code) {
        const errorData = constants_1.CODES_MAP[code];
        return errorData
            ? new APIException(code, errorData)
            : new APIException(code, {
                name: 'BaileysRaveException.Unknown',
                message: 'Erro desconhecido',
            });
    }
    static throw(code) {
        throw this.get(code);
    }
}
exports.APIException = APIException;

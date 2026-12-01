import { APIErrorData } from '../schemas/error';
export declare class APIException extends Error {
    readonly code: number;
    constructor(code: number, data: APIErrorData);
    static get(code: number): APIException;
    static throw(code: number): void;
}
//# sourceMappingURL=exceptions.d.ts.map
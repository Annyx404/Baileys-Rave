import { SocksProxies } from 'fetch-socks';
import { z } from 'zod';
import { GetRequestConfig, PostRequestConfig, RawRequestConfig } from '../schemas/configs';
export declare class HttpWorkflow {
    private __headers;
    private __weMeshHeaders;
    private __ssaid;
    private __currentProxy?;
    private __currentDispatcher?;
    get token(): string;
    get weMeshToken(): string;
    get proxy(): string | undefined;
    set token(token: string);
    set weMeshToken(token: string);
    get ssaid(): string;
    set ssaid(ssaid: string);
    set popHeaders(key: string);
    private __configureHeaders;
    private __handleResponse;
    private __sendDataRequest;
    offDispatcher: () => void;
    sendGetDelete: <T>(method: "GET" | "DELETE", config: GetRequestConfig, schema: z.ZodSchema) => Promise<T>;
    sendGet: <T>(config: GetRequestConfig, schema: z.ZodSchema) => Promise<T>;
    sendDelete: <T>(config: GetRequestConfig, schema: z.ZodSchema) => Promise<T>;
    sendPost: <T>(config: PostRequestConfig, schema: z.ZodSchema) => Promise<T>;
    sendPut: <T>(config: PostRequestConfig, schema: z.ZodSchema) => Promise<T>;
    sendWeMeshGet: <T>(config: GetRequestConfig, schema: z.ZodSchema) => Promise<T>;
    sendWeMeshPost: <T>(config: PostRequestConfig, schema: z.ZodSchema) => Promise<T>;
    sendRaw: <T>(config: RawRequestConfig, schema: z.ZodSchema) => Promise<T>;
    setProxy(rawProxy: string, socksProxy: SocksProxies): void;
}
//# sourceMappingURL=httpworkflow.d.ts.map
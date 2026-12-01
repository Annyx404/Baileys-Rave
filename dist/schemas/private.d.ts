import z from 'zod';
export declare const PagingSchema: z.ZodOptional<z.ZodObject<{
    next: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
export declare const MeshSocketConfigSchema: z.ZodObject<{
    meshId: z.ZodString;
    server: z.ZodString;
    userId: z.ZodNumber;
    credentials: z.ZodObject<{
        token: z.ZodString;
        deviceId: z.ZodString;
    }, z.core.$strip>;
    proxy: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type HeadersType = Record<string, string>;
export type MethodType = 'POST' | 'PUT';
export type AuthenticatorMethod = 'LOGIN' | 'REGISTER';
export type Paging = z.infer<typeof PagingSchema>;
export type MeshSocketConfig = z.infer<typeof MeshSocketConfigSchema>;
//# sourceMappingURL=private.d.ts.map
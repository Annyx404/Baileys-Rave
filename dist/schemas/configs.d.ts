import { z } from 'zod';
export declare const PostRequestConfigSchema: z.ZodObject<{
    path: z.ZodReadonly<z.ZodString>;
    baseUrl: z.ZodOptional<z.ZodString>;
    body: z.ZodReadonly<z.ZodString>;
    contentType: z.ZodOptional<z.ZodString>;
    headers: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, z.core.$strip>;
export declare const GetRequestConfigSchema: z.ZodObject<{
    path: z.ZodReadonly<z.ZodString>;
    baseUrl: z.ZodOptional<z.ZodString>;
    contentType: z.ZodOptional<z.ZodString>;
    headers: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, z.core.$strip>;
export declare const RawRequestConfigSchema: z.ZodObject<{
    method: z.ZodString;
    headers: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    path: z.ZodReadonly<z.ZodString>;
    body: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodInstanceOf<Buffer<ArrayBufferLike>>]>>;
}, z.core.$strip>;
export type PostRequestConfig = z.infer<typeof PostRequestConfigSchema>;
export type GetRequestConfig = z.infer<typeof GetRequestConfigSchema>;
export type RawRequestConfig = z.infer<typeof RawRequestConfigSchema>;
//# sourceMappingURL=configs.d.ts.map
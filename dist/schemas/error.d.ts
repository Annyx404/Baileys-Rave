import { z } from 'zod';
export declare const APIErrorDataSchema: z.ZodObject<{
    message: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type APIErrorData = z.infer<typeof APIErrorDataSchema>;
//# sourceMappingURL=error.d.ts.map
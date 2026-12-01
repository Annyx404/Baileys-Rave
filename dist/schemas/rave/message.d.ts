import z from 'zod';
export declare const MessageSchema: z.ZodPipe<z.ZodObject<{
    chat: z.ZodString;
    detected_lang: z.ZodString;
    id: z.ZodString;
    translations: z.ZodRecord<z.ZodString, z.ZodString>;
}, z.core.$strip>, z.ZodTransform<{
    content: string;
    detectedLang: string;
    id: string;
    translations: Record<string, string>;
}, {
    chat: string;
    detected_lang: string;
    id: string;
    translations: Record<string, string>;
}>>;
export type Message = z.infer<typeof MessageSchema>;
//# sourceMappingURL=message.d.ts.map
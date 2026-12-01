import z from 'zod';
export declare const ThreadSchema: z.ZodObject<{
    expiryMode: z.ZodNumber;
    isFriend: z.ZodBoolean;
    myself: z.ZodNumber;
    opposingUser: z.ZodNumber;
    spokenLangs: z.ZodArray<z.ZodString>;
    threadId: z.ZodString;
}, z.core.$strip>;
export type Thread = z.infer<typeof ThreadSchema>;
//# sourceMappingURL=thread.d.ts.map
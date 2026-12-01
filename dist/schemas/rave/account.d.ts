import z from 'zod';
export declare const AccountSchema: z.ZodObject<{
    acceptDataPolicy: z.ZodNumber;
    acceptPrivacy: z.ZodNumber;
    acceptTos: z.ZodNumber;
    acceptWebIndexing: z.ZodNumber;
    gender: z.ZodString;
    pornScore: z.ZodNumber;
    userScore: z.ZodNumber;
    yearOfBirth: z.ZodNumber;
    avatar: z.ZodString;
    country: z.ZodString;
    displayName: z.ZodOptional<z.ZodString>;
    handle: z.ZodOptional<z.ZodString>;
    id: z.ZodNumber;
    lang: z.ZodOptional<z.ZodString>;
    lat: z.ZodNumber;
    lng: z.ZodNumber;
    name: z.ZodString;
}, z.core.$strip>;
export type Account = z.infer<typeof AccountSchema>;
//# sourceMappingURL=account.d.ts.map
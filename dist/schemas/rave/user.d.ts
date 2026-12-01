import z from 'zod';
export declare const UserSchema: z.ZodObject<{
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
export declare const ProfileSchema: z.ZodObject<{
    name: z.ZodString;
    handle: z.ZodOptional<z.ZodString>;
    avatar: z.ZodString;
    country: z.ZodString;
    displayName: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type User = z.infer<typeof UserSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
//# sourceMappingURL=user.d.ts.map
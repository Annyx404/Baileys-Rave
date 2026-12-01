import z from 'zod';
export declare const LanguagesSchema: z.ZodEnum<{
    pt: "pt";
    ru: "ru";
    en: "en";
    de: "de";
    fr: "fr";
    es: "es";
    it: "it";
    ar: "ar";
    pl: "pl";
    nl: "nl";
    uk: "uk";
}>;
export declare const AuthenticatorMethodSchema: z.ZodEnum<{
    LOGIN: "LOGIN";
    REGISTER: "REGISTER";
}>;
export declare const SitesSchema: z.ZodEnum<{
    Telegram: "Telegram";
}>;
export declare const CredentialsSchema: z.ZodObject<{
    token: z.ZodString;
    deviceId: z.ZodString;
}, z.core.$strip>;
export declare const RaveConfigSchema: z.ZodObject<{
    credentials: z.ZodOptional<z.ZodObject<{
        token: z.ZodString;
        deviceId: z.ZodString;
    }, z.core.$strip>>;
    enableLogging: z.ZodOptional<z.ZodBoolean>;
    account: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const EditProfileBuilderSchema: z.ZodObject<{
    displayAvatar: z.ZodOptional<z.ZodString>;
    displayName: z.ZodOptional<z.ZodString>;
    handle: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const GetManyMeshesSchema: z.ZodObject<{
    isPublic: z.ZodOptional<z.ZodBoolean>;
    limit: z.ZodDefault<z.ZodNumber>;
    hasFriends: z.ZodOptional<z.ZodBoolean>;
    local: z.ZodOptional<z.ZodBoolean>;
    hasInvited: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type Credentials = z.infer<typeof CredentialsSchema>;
export type RaveConfig = z.infer<typeof RaveConfigSchema>;
export type EditProfileBuilder = z.infer<typeof EditProfileBuilderSchema>;
export type GetManyMeshesParams = z.infer<typeof GetManyMeshesSchema>;
export type Languages = z.infer<typeof LanguagesSchema>;
export type AuthenticatorMethod = z.infer<typeof AuthenticatorMethodSchema>;
export type Sites = z.infer<typeof SitesSchema>;
//# sourceMappingURL=public.d.ts.map
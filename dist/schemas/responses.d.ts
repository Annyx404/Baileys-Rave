import z from 'zod';
export declare const EditProfileSchema: z.ZodObject<{
    data: z.ZodObject<{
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
}, z.core.$strip>;
export declare const SendMagicLinkSchema: z.ZodPipe<z.ZodObject<{
    state_id: z.ZodString;
}, z.core.$strip>, z.ZodTransform<{
    stateId: string;
}, {
    state_id: string;
}>>;
export declare const CheckRegisterStateSchema: z.ZodPipe<z.ZodObject<{
    authenticated: z.ZodBoolean;
    is_second_factor_login: z.ZodOptional<z.ZodBoolean>;
    oauth: z.ZodOptional<z.ZodObject<{
        access_token: z.ZodString;
        id_token: z.ZodString;
        refresh_token: z.ZodString;
        expires_in: z.ZodString;
        token_type: z.ZodString;
    }, z.core.$strip>>;
    user: z.ZodOptional<z.ZodObject<{
        created_at: z.ZodString;
        updated_at: z.ZodString;
        issuer: z.ZodString;
        user_id: z.ZodString;
        identifier: z.ZodString;
        email: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodTransform<{
    authenticated: boolean;
    isSecondFactorLogin: boolean | undefined;
    oauth: {
        accessToken: string;
        idToken: string;
        refreshToken: string;
        expiresIn: string;
        tokenType: string;
    } | undefined;
    user: {
        createdAt: string;
        updatedAt: string;
        issuer: string;
        userId: string;
        identifier: string;
        email: string;
    } | undefined;
}, {
    authenticated: boolean;
    is_second_factor_login?: boolean | undefined;
    oauth?: {
        access_token: string;
        id_token: string;
        refresh_token: string;
        expires_in: string;
        token_type: string;
    } | undefined;
    user?: {
        created_at: string;
        updated_at: string;
        issuer: string;
        user_id: string;
        identifier: string;
        email: string;
    } | undefined;
}>>;
export declare const ParseUserCredentialsSchema: z.ZodObject<{
    objectId: z.ZodString;
    createdAt: z.ZodString;
    username: z.ZodString;
    sessionToken: z.ZodString;
}, z.core.$strip>;
export declare const MojoLoginSchema: z.ZodObject<{
    data: z.ZodObject<{
        isValid: z.ZodBoolean;
        newUser: z.ZodOptional<z.ZodBoolean>;
        suggestedHandles: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const AuthenticateSchema: z.ZodObject<{
    isNewUser: z.ZodBoolean;
    email: z.ZodString;
    username: z.ZodString;
    deviceId: z.ZodString;
    token: z.ZodString;
}, z.core.$strip>;
export declare const GetAvatarUploadSchema: z.ZodObject<{
    data: z.ZodObject<{
        expiresAt: z.ZodString;
        fileName: z.ZodString;
        mime: z.ZodString;
        uploadUrl: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const GetManyMeshesSchema: z.ZodObject<{
    data: z.ZodArray<z.ZodObject<{
        mesh: z.ZodObject<{
            blurT: z.ZodOptional<z.ZodBoolean>;
            category: z.ZodString;
            channel: z.ZodNumber;
            createdAt: z.ZodString;
            currentState: z.ZodEnum<{
                play: "play";
                paus: "paus";
            }>;
            explicit: z.ZodBoolean;
            id: z.ZodString;
            isFriend: z.ZodBoolean;
            isLocal: z.ZodBoolean;
            isPublic: z.ZodBoolean;
            kickMode: z.ZodString;
            maturity: z.ZodString;
            mediaUrl: z.ZodString;
            originator: z.ZodNumber;
            playMode: z.ZodString;
            position: z.ZodNumber;
            server: z.ZodString;
            shareLink: z.ZodString;
            thumbnails: z.ZodOptional<z.ZodObject<{
                channel: z.ZodOptional<z.ZodString>;
                standard: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodString>;
                maxres: z.ZodOptional<z.ZodString>;
                medium: z.ZodOptional<z.ZodString>;
                default: z.ZodOptional<z.ZodString>;
                high: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            time: z.ZodNumber;
            videoAuthor: z.ZodString;
            videoDuration: z.ZodNumber;
            videoProvider: z.ZodString;
            videoPublishedAt: z.ZodString;
            videoThumbnail: z.ZodString;
            videoTitle: z.ZodString;
            videoUrl: z.ZodString;
            vikiPass: z.ZodBoolean;
            voipMode: z.ZodString;
        }, z.core.$strip>;
        users: z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>;
    paging: z.ZodOptional<z.ZodObject<{
        next: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const GetMeshSchema: z.ZodObject<{
    data: z.ZodObject<{
        users: z.ZodArray<z.ZodObject<{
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
        blurT: z.ZodOptional<z.ZodBoolean>;
        category: z.ZodString;
        channel: z.ZodNumber;
        createdAt: z.ZodString;
        currentState: z.ZodEnum<{
            play: "play";
            paus: "paus";
        }>;
        explicit: z.ZodBoolean;
        id: z.ZodString;
        isFriend: z.ZodBoolean;
        isLocal: z.ZodBoolean;
        isPublic: z.ZodBoolean;
        kickMode: z.ZodString;
        maturity: z.ZodString;
        mediaUrl: z.ZodString;
        originator: z.ZodNumber;
        playMode: z.ZodString;
        position: z.ZodNumber;
        server: z.ZodString;
        shareLink: z.ZodString;
        thumbnails: z.ZodOptional<z.ZodObject<{
            channel: z.ZodOptional<z.ZodString>;
            standard: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodString>;
            maxres: z.ZodOptional<z.ZodString>;
            medium: z.ZodOptional<z.ZodString>;
            default: z.ZodOptional<z.ZodString>;
            high: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        time: z.ZodNumber;
        videoAuthor: z.ZodString;
        videoDuration: z.ZodNumber;
        videoProvider: z.ZodString;
        videoPublishedAt: z.ZodString;
        videoThumbnail: z.ZodString;
        videoTitle: z.ZodString;
        videoUrl: z.ZodString;
        vikiPass: z.ZodBoolean;
        voipMode: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const GetUserSchema: z.ZodObject<{
    data: z.ZodObject<{
        bio: z.ZodObject<{
            bio: z.ZodOptional<z.ZodString>;
            metadata: z.ZodObject<{
                position: z.ZodNumber;
                privacy: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        profile: z.ZodObject<{
            name: z.ZodString;
            handle: z.ZodOptional<z.ZodString>;
            avatar: z.ZodString;
            country: z.ZodString;
            displayName: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const FriendshipSchema: z.ZodObject<{
    data: z.ZodObject<{
        fromUserId: z.ZodNumber;
        state: z.ZodString;
        toUserId: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const ValidateMeSchema: z.ZodObject<{
    data: z.ZodString;
}, z.core.$strip>;
export declare const GetThreadsSchema: z.ZodObject<{
    data: z.ZodArray<z.ZodObject<{
        expiryMode: z.ZodNumber;
        isFriend: z.ZodBoolean;
        myself: z.ZodNumber;
        opposingUser: z.ZodNumber;
        spokenLangs: z.ZodArray<z.ZodString>;
        threadId: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const GetThreadSchema: z.ZodObject<{
    data: z.ZodObject<{
        expiryMode: z.ZodNumber;
        isFriend: z.ZodBoolean;
        myself: z.ZodNumber;
        opposingUser: z.ZodNumber;
        spokenLangs: z.ZodArray<z.ZodString>;
        threadId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const SendMessageSchema: z.ZodObject<{
    data: z.ZodObject<{
        correlateId: z.ZodString;
        threadId: z.ZodString;
        messageType: z.ZodString;
        originator: z.ZodNumber;
        messageBody: z.ZodPipe<z.ZodObject<{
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
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const StatusSchema: z.ZodObject<{
    status: z.ZodNumber;
}, z.core.$strip>;
export declare const GetAccountSchema: z.ZodObject<{
    data: z.ZodObject<{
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
}, z.core.$strip>;
export declare const GetSuccessSchema: z.ZodObject<{
    success: z.ZodBoolean;
}, z.core.$strip>;
export declare const GetFriendsSchema: z.ZodObject<{
    data: z.ZodArray<z.ZodObject<{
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
export type EditProfileResponse = z.infer<typeof EditProfileSchema>;
export type SendMagicLinkResponse = z.infer<typeof SendMagicLinkSchema>;
export type CheckRegisterStateResponse = z.infer<typeof CheckRegisterStateSchema>;
export type ParseUserCredentialsResponse = z.infer<typeof ParseUserCredentialsSchema>;
export type MojoLoginResponse = z.infer<typeof MojoLoginSchema>;
export type AuthenticateResponse = z.infer<typeof AuthenticateSchema>;
export type GetAvatarUploadResponse = z.infer<typeof GetAvatarUploadSchema>;
export type GetManyMeshesResponse = z.infer<typeof GetManyMeshesSchema>;
export type GetMeshResponse = z.infer<typeof GetMeshSchema>;
export type GetUserResponse = z.infer<typeof GetUserSchema>;
export type FriendshipResponse = z.infer<typeof FriendshipSchema>;
export type ValidateMeResponse = z.infer<typeof ValidateMeSchema>;
export type GetThreadsResponse = z.infer<typeof GetThreadsSchema>;
export type GetThreadResponse = z.infer<typeof GetThreadSchema>;
export type SendMessageResponse = z.infer<typeof SendMessageSchema>;
export type StatusedResponse = z.infer<typeof StatusSchema>;
export type GetAccountResponse = z.infer<typeof GetAccountSchema>;
export type GetSuccessResponse = z.infer<typeof GetSuccessSchema>;
export type GetFriendsResponse = z.infer<typeof GetFriendsSchema>;
//# sourceMappingURL=responses.d.ts.map
import { HttpWorkflow } from '../core/httpworkflow';
import { EditProfileBuilder, RaveConfig, User } from '../schemas';
import { EditProfileResponse, GetAvatarUploadResponse, GetUserResponse, FriendshipResponse } from '../schemas/responses';
export interface ProfileChanges {
    name?: string;
    handle?: string;
    avatar?: string;
    country?: string;
    globalHideMature?: boolean;
    metadata?: {
        position: number;
        privacy: string;
    };
}
export interface GalleryItem {
    id: string;
    aspectRatio?: string;
    images?: Record<string, string>;
    mediaClass?: string;
    metadata?: {
        position?: number;
        privacy?: string;
    };
}
export declare class UserFactory {
    private readonly __http;
    private readonly __config;
    constructor(http: HttpWorkflow, config?: RaveConfig);
    private __friendshipRequests;
    private __friendshipDelete;
    get: (userId: number) => Promise<GetUserResponse>;
    getFriends: (limit?: number) => Promise<User[]>;
    sendFriendship: (userId: number) => Promise<FriendshipResponse>;
    acceptFriendship: (userId: number) => Promise<FriendshipResponse>;
    declineFriendship: (userId: number) => Promise<FriendshipResponse>;
    deleteFriendship: (userId: number) => Promise<boolean>;
    deleteFriend: (userId: number) => Promise<boolean>;
    edit: (builder: EditProfileBuilder) => Promise<EditProfileResponse>;
    hideLocation: (hide?: boolean) => Promise<boolean>;
    updateProfile: (userId: number, changes: ProfileChanges) => Promise<unknown>;
    getMany: (userIds: number | number[], includeOnline?: boolean) => Promise<User[]>;
    getFriendRequests: () => Promise<any[]>;
    private __perfilCompleto;
    setBio: (userId: number, bio: string) => Promise<unknown>;
    setDisplayName: (userId: number, displayName: string) => Promise<EditProfileResponse>;
    setOnlineVisible: (userId: number, visible: boolean) => Promise<unknown>;
    getAvatarUpload: (mime?: string) => Promise<GetAvatarUploadResponse>;
    uploadOnUrl: (uploadUrl: string, image: Buffer, mime?: string) => Promise<any>;
    uploadAvatar: (image: Buffer, mime?: string) => Promise<string>;
    setAvatar: (image: Buffer, mime?: string, aspectRatio?: string, contentHash?: string) => Promise<EditProfileResponse>;
    getGallery: (userId: number) => Promise<GalleryItem[]>;
    addGalleryItem: (image: Buffer, mime?: string, aspectRatio?: string, contentHash?: string) => Promise<GalleryItem | null>;
    deleteGalleryItem: (itemId: string) => Promise<boolean>;
}
//# sourceMappingURL=user-factory.d.ts.map
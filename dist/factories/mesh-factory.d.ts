import { HttpWorkflow } from '../core/httpworkflow';
import { GetManyMeshesParams, RaveConfig } from '../schemas';
import { GetManyMeshesResponse, GetMeshResponse } from '../schemas/responses';
import { MeshSocket } from '../core/mesh-socket';
import { Account } from '../schemas/rave/account';
export interface MediaUploadInfo {
    uploadUrl: string;
    postingUrl: string;
    fileName: string;
}
export type MeshPrivacy = 'private' | 'friends' | 'public';
export interface MeshSettings {
    isFriend: boolean;
    isLocal: boolean;
    isPublic: boolean;
    lat: number;
    lng: number;
    playMode: string;
    radius: number;
    voipMode: string;
}
export interface QueueItemInput {
    title: string;
    thumbnail: string;
    durationSeconds: number;
    video: string;
    author?: string;
    isLive?: boolean;
    replaceable?: boolean;
}
export declare class MeshFactory {
    private readonly __config;
    private readonly __http;
    private readonly __account;
    constructor(config: RaveConfig | undefined, http: HttpWorkflow, account: Account);
    private __getRaveLink;
    get: (meshId: string) => Promise<GetMeshResponse>;
    getByLink: (meshLink: string) => Promise<GetMeshResponse>;
    getMany: (params?: GetManyMeshesParams) => Promise<GetManyMeshesResponse>;
    getUsers: (meshId: string) => Promise<{
        avatar: string;
        country: string;
        id: number;
        lat: number;
        lng: number;
        name: string;
        displayName?: string | undefined;
        handle?: string | undefined;
        lang?: string | undefined;
    }[]>;
    kick: (meshId: string, userIds: number | number[], includeOnline?: boolean) => Promise<unknown>;
    transferLeadership: (meshId: string, newLeaderId: number | string) => Promise<boolean>;
    updateSettings: (meshId: string, changes?: Partial<MeshSettings>) => Promise<GetMeshResponse>;
    setPrivacy: (meshId: string, privacy: MeshPrivacy) => Promise<GetMeshResponse>;
    mute: (meshId: string, userId: number | string) => Promise<boolean>;
    unmute: (meshId: string, userId: number | string) => Promise<boolean>;
    setState: (meshId: string, state: "PLAY" | "PAUS", position: number) => Promise<unknown>;
    requestMediaUpload: (meshId: string, mime: string) => Promise<MediaUploadInfo | null>;
    uploadMedia: (meshId: string, data: Buffer, mime: string) => Promise<string>;
    join: (meshId: string) => Promise<MeshSocket>;
    vote: (meshId: string, video: string, urlBase?: string) => Promise<unknown>;
    likeSkip: (meshId: string, opinion: "LIKE" | "SKIP", video: string, videoInstanceId?: string, urlBase?: string) => Promise<boolean>;
    removeOpinion: (meshId: string, opinion: "LIKE" | "SKIP", video: string, videoInstanceId?: string, urlBase?: string) => Promise<boolean>;
    resume: (meshId: string) => Promise<unknown>;
    queueInsert: (meshId: string, item: QueueItemInput, position?: number, urlBase?: string) => Promise<unknown>;
}
//# sourceMappingURL=mesh-factory.d.ts.map
import { HttpWorkflow } from '../core/httpworkflow';
import { DisneyPlayable } from '../utils/disney';
import { YoutubeSearchResult } from '../utils/youtube';
export type { YoutubeSearchResult } from '../utils/youtube';
export interface YoutubeVideoInput {
    providerId: string;
    title: string;
    duration: number | string;
    thumbnail: string;
    author?: string;
    description?: string;
    isLive?: boolean;
    maturity?: string;
    viewCount?: number;
    thumbnails?: Record<string, string>;
    url?: string;
}
export interface RaveVideo {
    id: string;
    providerId: string;
    title: string;
    [key: string]: unknown;
}
export declare const toIsoDuration: (totalSeconds: number) => string;
export declare const raveVideoUrl: (video: string, base?: string) => string;
export declare const raveDisneyUrl: (video: string, base?: string) => string;
export declare class VideoFactory {
    private readonly __http;
    constructor(http: HttpWorkflow);
    registerYoutube: (video: YoutubeVideoInput) => Promise<RaveVideo>;
    getYoutube: (raveVideoId: string) => Promise<RaveVideo>;
    registerDisney: (playable: DisneyPlayable) => Promise<RaveVideo>;
    getDisney: (raveVideoId: string) => Promise<RaveVideo>;
    disneyUrl: (raveVideoId: string, base?: string) => string;
    searchYoutube: (query: string, limit?: number) => Promise<YoutubeSearchResult[]>;
}
//# sourceMappingURL=video-factory.d.ts.map
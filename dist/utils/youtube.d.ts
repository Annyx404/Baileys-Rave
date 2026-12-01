export interface YoutubeSearchResult {
    providerId: string;
    title: string;
    durationSeconds: number;
    durationText: string;
    author: string;
    viewCount: number | null;
    thumbnail: string;
    isLive: boolean;
    url: string;
}
export declare const parseClockDuration: (text?: string) => number;
export declare const parseViewCount: (renderer: any) => number | null;
export declare const parseYoutubeSearch: (json: any) => YoutubeSearchResult[];
//# sourceMappingURL=youtube.d.ts.map
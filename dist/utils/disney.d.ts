export interface DisneyPlayable {
    providerId: string;
    kind: 'EPISODE' | 'MOVIE';
    title: string;
    author: string;
    description: string;
    durationSeconds: number;
    thumbnail: string;
    thumbnails: {
        low: string;
        med: string;
        high: string;
    };
    season?: number;
    episode?: number;
    seasonId?: string;
}
export interface DisneySearchResult {
    entityId: string;
    title: string;
    description: string;
}
export interface DisneySeason {
    id: string;
    number: number;
    name: string;
    episodes: DisneyPlayable[];
}
export interface DisneyEntity {
    entityId: string;
    title: string;
    kind: 'SERIES' | 'MOVIE' | 'UNKNOWN';
    seasons: DisneySeason[];
    movie?: DisneyPlayable;
}
export declare const disneyImageUrl: (imageId: string, width?: number) => string;
export declare const parseDisneySearch: (json: any) => DisneySearchResult[];
export declare const parseDisneyEpisode: (item: any, seasonId?: string) => DisneyPlayable | null;
export declare const collectDisneyEpisodes: (json: any, seasonId?: string) => DisneyPlayable[];
export declare const findDisneyPagination: (json: any) => {
    hasMore: boolean;
    currentOffset: number;
} | null;
export declare const parseDisneyEntity: (json: any, entityId: string) => DisneyEntity;
export declare const disneyIsoDuration: (totalSeconds: number) => string;
export declare const buildRaveDisneyBody: (p: DisneyPlayable, playUrlBase?: string) => Record<string, unknown>;
//# sourceMappingURL=disney.d.ts.map
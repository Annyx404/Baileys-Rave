import { DisneyEntity, DisneyPlayable, DisneySearchResult } from '../utils/disney';
export type { DisneyPlayable, DisneySearchResult, DisneyEntity, } from '../utils/disney';
export type DisneyErrorCode = 'sem-sessao' | 'sessao-invalida' | 'rede' | 'sem-resultado' | 'sem-temporada' | 'sem-episodio' | 'sem-conteudo';
export declare class DisneyError extends Error {
    readonly code: DisneyErrorCode;
    readonly extra: Record<string, unknown>;
    constructor(code: DisneyErrorCode, message: string, extra?: Record<string, unknown>);
}
export interface DisneyResolveOptions {
    position?: number;
    season?: number;
    episode?: number;
}
export interface DisneyResolved {
    entity: DisneyEntity;
    playable: DisneyPlayable;
}
export declare class DisneyFactory {
    private readonly __file;
    private __mem?;
    private __mtime;
    private __refreshing?;
    private readonly __cache;
    constructor(sessionFile?: string);
    get sessionFile(): string;
    hasSession: () => boolean;
    search: (query: string, limit?: number) => Promise<DisneySearchResult[]>;
    entity: (entityId: string) => Promise<DisneyEntity>;
    resolve: (query: string, options?: DisneyResolveOptions) => Promise<DisneyResolved>;
    private __seasonEpisodes;
    private __fromCache;
    private __toCache;
    private __exploreHeaders;
    private __explore;
    private __getSession;
    private __saveSession;
    private __accessToken;
    private __refresh;
}
//# sourceMappingURL=disney-factory.d.ts.map
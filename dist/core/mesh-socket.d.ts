import { MeshSocketConfig } from '../schemas/private';
export interface SocketResponse {
    ok: boolean;
    data?: unknown;
    errorCode?: number | string;
    errorReason?: string;
    timedOut?: boolean;
}
export interface ChatOptions {
    text?: string;
    lang?: string;
    replyTo?: string | null;
    mentions?: {
        id: number | string;
        handle: string;
    }[];
    media?: {
        mime: string;
        url: string;
        isExplicit?: boolean;
    }[];
    id?: string;
}
export interface ChatResult extends SocketResponse {
    messageId: string;
    echoId?: string;
}
export declare class MeshSocket {
    private __config;
    private __url;
    private __peerId;
    private __websocket;
    private __heartbeat?;
    private __lastActivity;
    private __pending;
    private __echoes;
    private __meshState;
    private __videoInstanceId;
    constructor(config: MeshSocketConfig);
    private __touch;
    private __startHeartbeat;
    private __stopHeartbeat;
    private __send;
    private __sendFullyJoined;
    private __pingServer;
    private __onResponse;
    private __onChatEcho;
    private __findInstanceId;
    private __onStateMessage;
    private __flushPending;
    private __flushEchoes;
    private __newId;
    private __requestRaw;
    send: (payload: object) => boolean;
    notify: (method: string, data?: object) => boolean;
    request: (method: string, data?: object, timeoutMs?: number) => Promise<SocketResponse>;
    private __chatData;
    waitForEcho: (messageId: string, text?: string, timeoutMs?: number) => Promise<string | null>;
    sendChat: (options: ChatOptions) => string | null;
    sendChatAndWait: (options: ChatOptions, timeoutMs?: number) => Promise<ChatResult>;
    private __reactionData;
    sendReaction: (messageId: string, emoji: string | null) => string | null;
    removeReaction: (messageId: string, emoji: string) => string | null;
    sendTyping: (isTyping: boolean) => boolean;
    get isOpen(): boolean;
    get peerId(): string;
    get lastActivityAt(): number;
    get videoInstanceId(): string | undefined;
    get meshState(): Record<string, any> | undefined;
    onopen: (handler: () => void) => void;
    onclose: (handler: () => Promise<void>) => void;
    onerror: (handler: () => Promise<void>) => void;
    onmessage: (handler: (data: string) => Promise<void>) => void;
    sendMessage: (content: string, lang?: string) => void;
    terminate: () => void;
    leave: () => void;
}
//# sourceMappingURL=mesh-socket.d.ts.map
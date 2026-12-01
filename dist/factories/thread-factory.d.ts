import { HttpWorkflow } from '../core/httpworkflow';
import { Thread } from '../schemas/rave/thread';
import { SendMessageResponse } from '../schemas/responses';
export declare class ThreadFactory {
    private readonly __http;
    constructor(http: HttpWorkflow);
    getMany: () => Promise<Thread[]>;
    create: (userId: number) => Promise<Thread>;
    sendMessage: (threadId: string, content: string) => Promise<SendMessageResponse>;
}
//# sourceMappingURL=thread-factory.d.ts.map
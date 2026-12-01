import z from 'zod';
export declare const MeshSchema: z.ZodObject<{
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
export type Mesh = z.infer<typeof MeshSchema>;
//# sourceMappingURL=mesh.d.ts.map
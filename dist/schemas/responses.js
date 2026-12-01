"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetFriendsSchema = exports.GetSuccessSchema = exports.GetAccountSchema = exports.StatusSchema = exports.SendMessageSchema = exports.GetThreadSchema = exports.GetThreadsSchema = exports.ValidateMeSchema = exports.FriendshipSchema = exports.GetUserSchema = exports.GetMeshSchema = exports.GetManyMeshesSchema = exports.GetAvatarUploadSchema = exports.AuthenticateSchema = exports.MojoLoginSchema = exports.ParseUserCredentialsSchema = exports.CheckRegisterStateSchema = exports.SendMagicLinkSchema = exports.EditProfileSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const user_1 = require("./rave/user");
const mesh_1 = require("./rave/mesh");
const private_1 = require("./private");
const thread_1 = require("./rave/thread");
const message_1 = require("./rave/message");
const account_1 = require("./rave/account");
exports.EditProfileSchema = zod_1.default.object({
    data: user_1.UserSchema,
});
exports.SendMagicLinkSchema = zod_1.default
    .object({
    state_id: zod_1.default.string(),
})
    .transform((data) => {
    return {
        stateId: data.state_id,
    };
});
exports.CheckRegisterStateSchema = zod_1.default
    .object({
    authenticated: zod_1.default.boolean(),
    is_second_factor_login: zod_1.default.boolean().optional(),
    oauth: zod_1.default
        .object({
        access_token: zod_1.default.string(),
        id_token: zod_1.default.string(),
        refresh_token: zod_1.default.string(),
        expires_in: zod_1.default.string(),
        token_type: zod_1.default.string(),
    })
        .optional(),
    user: zod_1.default
        .object({
        created_at: zod_1.default.string(),
        updated_at: zod_1.default.string(),
        issuer: zod_1.default.string(),
        user_id: zod_1.default.string(),
        identifier: zod_1.default.string(),
        email: zod_1.default.string(),
    })
        .optional(),
})
    .transform((data) => {
    return {
        authenticated: data.authenticated,
        isSecondFactorLogin: data.is_second_factor_login,
        oauth: data.oauth
            ? {
                accessToken: data.oauth.access_token,
                idToken: data.oauth.id_token,
                refreshToken: data.oauth.refresh_token,
                expiresIn: data.oauth.expires_in,
                tokenType: data.oauth.token_type,
            }
            : undefined,
        user: data.user
            ? {
                createdAt: data.user.created_at,
                updatedAt: data.user.updated_at,
                issuer: data.user.issuer,
                userId: data.user.user_id,
                identifier: data.user.identifier,
                email: data.user.email,
            }
            : undefined,
    };
});
exports.ParseUserCredentialsSchema = zod_1.default.object({
    objectId: zod_1.default.string(),
    createdAt: zod_1.default.string(),
    username: zod_1.default.string(),
    sessionToken: zod_1.default.string(),
});
exports.MojoLoginSchema = zod_1.default.object({
    data: zod_1.default.object({
        isValid: zod_1.default.boolean(),
        newUser: zod_1.default.boolean().optional(),
        suggestedHandles: zod_1.default.array(zod_1.default.string()),
    }),
});
exports.AuthenticateSchema = zod_1.default.object({
    isNewUser: zod_1.default.boolean(),
    email: zod_1.default.string(),
    username: zod_1.default.string(),
    deviceId: zod_1.default.string(),
    token: zod_1.default.string(),
});
exports.GetAvatarUploadSchema = zod_1.default.object({
    data: zod_1.default.object({
        expiresAt: zod_1.default.string(),
        fileName: zod_1.default.string(),
        mime: zod_1.default.string(),
        uploadUrl: zod_1.default.string(),
    }),
});
exports.GetManyMeshesSchema = zod_1.default.object({
    data: zod_1.default.array(zod_1.default.object({
        mesh: mesh_1.MeshSchema,
        users: zod_1.default.array(user_1.UserSchema),
    })),
    paging: private_1.PagingSchema,
});
exports.GetMeshSchema = zod_1.default.object({
    data: zod_1.default.object(Object.assign(Object.assign({}, mesh_1.MeshSchema.shape), { users: zod_1.default.array(user_1.UserSchema) })),
});
exports.GetUserSchema = zod_1.default.object({
    data: zod_1.default.object({
        bio: zod_1.default.object({
            bio: zod_1.default.string().optional(),
            metadata: zod_1.default.object({
                position: zod_1.default.number(),
                privacy: zod_1.default.string(),
            }),
        }),
        profile: user_1.ProfileSchema,
    }),
});
exports.FriendshipSchema = zod_1.default.object({
    data: zod_1.default.object({
        fromUserId: zod_1.default.number(),
        state: zod_1.default.string(),
        toUserId: zod_1.default.number(),
    }),
});
exports.ValidateMeSchema = zod_1.default.object({
    data: zod_1.default.string(),
});
exports.GetThreadsSchema = zod_1.default.object({
    data: zod_1.default.array(thread_1.ThreadSchema),
});
exports.GetThreadSchema = zod_1.default.object({
    data: thread_1.ThreadSchema,
});
exports.SendMessageSchema = zod_1.default.object({
    data: zod_1.default.object({
        correlateId: zod_1.default.string(),
        threadId: zod_1.default.string(),
        messageType: zod_1.default.string(),
        originator: zod_1.default.number(),
        messageBody: message_1.MessageSchema,
    }),
});
exports.StatusSchema = zod_1.default.object({
    status: zod_1.default.number(),
});
exports.GetAccountSchema = zod_1.default.object({
    data: account_1.AccountSchema,
});
exports.GetSuccessSchema = zod_1.default.object({
    success: zod_1.default.boolean(),
});
exports.GetFriendsSchema = zod_1.default.object({
    data: zod_1.default.array(user_1.UserSchema),
});

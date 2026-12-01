import { HttpWorkflow } from '../core/httpworkflow';
import { RaveConfig } from '../schemas';
import { Languages } from '../schemas/public';
import { Account } from '../schemas/rave/account';
import { AuthenticateResponse, CheckRegisterStateResponse, MojoLoginResponse, ParseUserCredentialsResponse, SendMagicLinkResponse } from '../schemas/responses';
export declare class AuthFactory {
    private __config;
    private readonly __http;
    constructor(config: RaveConfig | undefined, http: HttpWorkflow);
    get account(): {
        acceptDataPolicy: number;
        acceptPrivacy: number;
        acceptTos: number;
        acceptWebIndexing: number;
        gender: string;
        pornScore: number;
        userScore: number;
        yearOfBirth: number;
        avatar: string;
        country: string;
        id: number;
        lat: number;
        lng: number;
        name: string;
        displayName?: string | undefined;
        handle?: string | undefined;
        lang?: string | undefined;
    } | undefined;
    private __authenticator;
    getAccount: () => Promise<Account>;
    refreshJWT: (deviceId?: string) => Promise<string>;
    authenticate: (token: string, deviceId: string) => Promise<Account>;
    sendMagicLink: (email: string, language?: Languages) => Promise<SendMagicLinkResponse>;
    checkRegisterState: (stateId: string) => Promise<CheckRegisterStateResponse>;
    parseUserCredentials: (idToken: string, email: string) => Promise<ParseUserCredentialsResponse>;
    mojoLogin: (email: string, parseId: string, parseToken: string, name: string, deviceId?: string, language?: Languages) => Promise<MojoLoginResponse>;
    login: (stateId: string, name?: string, deviceId?: string, language?: Languages) => Promise<AuthenticateResponse>;
    register: (stateId: string, name?: string, deviceId?: string, language?: Languages) => Promise<AuthenticateResponse>;
}
//# sourceMappingURL=auth-factory.d.ts.map
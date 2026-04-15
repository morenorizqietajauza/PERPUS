import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(body: {
        name: string;
        email: string;
        password: string;
        role: 'SOCIETY' | 'OWNER';
    }): Promise<{
        message: string;
        user: any;
    }>;
    login(body: {
        email: string;
        password: string;
    }): Promise<{
        message: string;
        access_token: string;
    }>;
    getProfile(req: any): {
        message: string;
        user: any;
    };
}

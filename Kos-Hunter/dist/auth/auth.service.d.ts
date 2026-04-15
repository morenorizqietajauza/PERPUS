import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(data: {
        name: string;
        email: string;
        password: string;
        role: 'SOCIETY' | 'OWNER';
    }): Promise<{
        message: string;
        user: any;
    }>;
    login(data: {
        email: string;
        password: string;
    }): Promise<{
        message: string;
        access_token: string;
    }>;
    validateUser(userId: number): Promise<any>;
}

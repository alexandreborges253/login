export declare class AuthService {
    private users;
    validateUser(email: string, password: string): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
            password: string;
        };
    } | {
        message: string;
        user?: undefined;
    }>;
}

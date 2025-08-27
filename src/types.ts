export type User = {
    id: string;
    username: string;
    name: string;
    image: string;
    email: string;
    bio?: string;
    created_at?: string;
};

export type AuthState = 'login' | 'signup' | 'authenticated';


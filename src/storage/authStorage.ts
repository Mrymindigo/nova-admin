const TOKEN_KEY = 'nova-admin:token';

export const loadToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const saveToken = (token: string | null): void => {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_KEY);
    }
};

export const clearToken = (): void => localStorage.removeItem(TOKEN_KEY);
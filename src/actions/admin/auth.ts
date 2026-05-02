import type { BaseResponse } from "@/types/pagination";

const apiUrl = import.meta.env.VITE_API_URL;

export interface LoginResponse extends BaseResponse {
    status: "success" | "error";
    message: string;
    data?: {
        user: {
            id: number;
            name: string;
            email: string;
            roles: Array<{ id: number; name: string }>;
        };
        token: string;
    };
}

export const login = async (credentials: Record<string, string>): Promise<LoginResponse> => {
    const response = await fetch(`${apiUrl}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        body: JSON.stringify(credentials),
    });

    return await response.json();
};

export const logout = async (token: string): Promise<BaseResponse> => {
    const response = await fetch(`${apiUrl}/logout`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": `Bearer ${token}`,
        },
    });

    return await response.json();
};

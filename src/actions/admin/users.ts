import { adminFetch } from "@/utils/adminApi";

export const getUsers = async () => {
    const response = await adminFetch(`/users`);
    return await response.json();
};

export const createUser = async (data: Record<string, string | number | undefined>) => {

    const response = await adminFetch(`/users`, {
        method: "POST",
        body: JSON.stringify(data),
    });

    return await response.json();
};

export const updateUser = async (id: number, data: Record<string, string | number | undefined>) => {
    const response = await adminFetch(`/users/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
    return await response.json();
};

export const deleteUser = async (id: number) => {
    const response = await adminFetch(`/users/${id}`, {
        method: "DELETE",
    });
    return await response.json();
};

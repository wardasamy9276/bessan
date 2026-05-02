import type { AdminContactResponse } from '@/types/admin/contacts';
import type { BaseResponse } from '@/types/pagination';
import { adminFetch } from "@/utils/adminApi";

export const getAdminContacts = async (): Promise<AdminContactResponse> => {
    const response = await adminFetch(`/contacts`);
    const data = await response.json();
    return data;
}

export const deleteContact = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/contacts/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();
    return data;
}

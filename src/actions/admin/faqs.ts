import type { AdminFaqDetailResponse, AdminFaqResponse, AdminFaqFormData } from "@/types/admin/faqs";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminFaqs = async (): Promise<AdminFaqResponse> => {
    const response = await adminFetch(`/faqs`);
    return await response.json();
}

export const createFaq = async (data: AdminFaqFormData): Promise<AdminFaqDetailResponse> => {
    const response = await adminFetch(`/faqs`, {
        method: "POST",
        body: JSON.stringify(data),
    });
    return await response.json();
}

export const updateFaq = async (id: number, data: AdminFaqFormData): Promise<AdminFaqDetailResponse> => {
    const response = await adminFetch(`/faqs/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
    return await response.json();
}

export const deleteFaq = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/faqs/${id}`, {
        method: "DELETE",
    });
    return await response.json();
}

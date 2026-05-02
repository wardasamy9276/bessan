import type { AdminPartnerDetailResponse, AdminPartnerResponse } from "@/types/admin/partners";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminPartners = async (page: number = 1, per_page: number = 15): Promise<AdminPartnerResponse> => {
    const response = await adminFetch(`/partners/all?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
}

export const createPartner = async (formData: FormData): Promise<AdminPartnerDetailResponse> => {
    const response = await adminFetch(`/partners`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const updatePartner = async (id: number, formData: FormData): Promise<AdminPartnerDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/partners/${id}`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const deletePartner = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/partners/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();
    return data;
}

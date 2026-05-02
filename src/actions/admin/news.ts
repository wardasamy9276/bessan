import type { AdminNewsDetailResponse, AdminNewsResponse } from "@/types/admin/news";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminNews = async (page: number = 1, per_page: number = 15): Promise<AdminNewsResponse> => {
    const response = await adminFetch(`/news/all?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
}

export const createNews = async (formData: FormData): Promise<AdminNewsDetailResponse> => {
    const response = await adminFetch(`/news`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const updateNews = async (id: number, formData: FormData): Promise<AdminNewsDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/news/${id}`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const deleteNews = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/news/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();
    return data;
}

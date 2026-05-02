import type { AdminActivityDetailResponse, AdminActivityResponse } from "@/types/admin/activities";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminActivities = async (page: number = 1, per_page: number = 10): Promise<AdminActivityResponse> => {
    const response = await adminFetch(`/activities/all?page=${page}&per_page=${per_page}`);
    return await response.json();
}

export const createActivity = async (formData: FormData): Promise<AdminActivityDetailResponse> => {
    const response = await adminFetch(`/activities`, {
        method: "POST",
        body: formData,
    }, true);
    return await response.json();
}

export const updateActivity = async (id: number, formData: FormData): Promise<AdminActivityDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/activities/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    return await response.json();
}

export const deleteActivity = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/activities/${id}`, {
        method: "DELETE",
    });
    return await response.json();
}

import type { AdminProgramDetailResponse, AdminProgramsResponse } from "@/types/admin/programs";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminPrograms = async (page: number = 1, per_page: number = 10): Promise<AdminProgramsResponse> => {
    const response = await adminFetch(`/programs/all?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
}

export const createProgram = async (formData: FormData): Promise<AdminProgramDetailResponse> => {
    const response = await adminFetch(`/programs`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const updateProgram = async (id: number, formData: FormData): Promise<AdminProgramDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/programs/${id}`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const deleteProgram = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/programs/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();
    return data;
}

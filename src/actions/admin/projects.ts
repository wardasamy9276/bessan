import type { AdminProjectDetailResponse, AdminProjectResponse } from "@/types/admin/projects";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminProjects = async (page: number = 1, per_page: number = 10): Promise<AdminProjectResponse> => {
    const response = await adminFetch(`/projects/all?page=${page}&per_page=${per_page}`);
    return await response.json();
}

export const createProject = async (formData: FormData): Promise<AdminProjectDetailResponse> => {
    const response = await adminFetch(`/projects`, {
        method: "POST",
        body: formData,
    }, true);
    return await response.json();
}

export const updateProject = async (id: number, formData: FormData): Promise<AdminProjectDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/projects/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    return await response.json();
}

export const deleteProject = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/projects/${id}`, {
        method: "DELETE",
    });
    return await response.json();
}

import type { OrphanListResponse, OrphanDetailResponse } from "@/types/admin/orphans";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminOrphans = async (page: number = 1, per_page: number = 15): Promise<OrphanListResponse> => {
    const response = await adminFetch(`/orphans?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createOrphan = async (formData: FormData): Promise<OrphanDetailResponse> => {
    const response = await adminFetch(`/orphans`, {
        method: "POST",
        body: formData,
    }, true);
    return response.json();
};

export const updateOrphan = async (id: number, formData: FormData): Promise<OrphanDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/orphans/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    return response.json();
};

export const deleteOrphan = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/orphans/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportOrphans = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/orphans/export?token=${token}`, "الأيتام.xlsx");
};

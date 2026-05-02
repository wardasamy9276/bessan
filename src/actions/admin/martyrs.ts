import type { MartyrListResponse, MartyrDetailResponse } from "@/types/admin/martyrs";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminMartyrs = async (page: number = 1, per_page: number = 15): Promise<MartyrListResponse> => {
    const response = await adminFetch(`/martyrs?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createMartyr = async (formData: FormData): Promise<MartyrDetailResponse> => {
    const response = await adminFetch(`/martyrs`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateMartyr = async (id: number, formData: FormData): Promise<MartyrDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/martyrs/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteMartyr = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/martyrs/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportMartyrs = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/martyrs/export?token=${token}`, "الشهداء.xlsx");
};

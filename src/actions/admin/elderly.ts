import type { ElderlyListResponse, ElderlyDetailResponse } from "@/types/admin/elderly";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminElderly = async (page: number = 1, per_page: number = 15): Promise<ElderlyListResponse> => {
    const response = await adminFetch(`/elderly?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createElderly = async (formData: FormData): Promise<ElderlyDetailResponse> => {
    const response = await adminFetch(`/elderly`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateElderly = async (id: number, formData: FormData): Promise<ElderlyDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/elderly/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteElderly = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/elderly/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportElderly = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/elderly/export?token=${token}`, "كبار-السن.xlsx");
};

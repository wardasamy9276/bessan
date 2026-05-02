import type { WidowDivorcedListResponse, WidowDivorcedDetailResponse } from "@/types/admin/widows-divorced";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminWidowsDivorced = async (page: number = 1, per_page: number = 15): Promise<WidowDivorcedListResponse> => {
    const response = await adminFetch(`/widows-divorced?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createWidowDivorced = async (formData: FormData): Promise<WidowDivorcedDetailResponse> => {
    const response = await adminFetch(`/widows-divorced`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateWidowDivorced = async (id: number, formData: FormData): Promise<WidowDivorcedDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/widows-divorced/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteWidowDivorced = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/widows-divorced/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportWidowsDivorced = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/widows-divorced/export?token=${token}`, "الأرامل-والمطلقات.xlsx");
};

import type { InjuredListResponse, InjuredDetailResponse } from "@/types/admin/injured";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminInjured = async (page: number = 1, per_page: number = 15): Promise<InjuredListResponse> => {
    const response = await adminFetch(`/injured?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createInjured = async (formData: FormData): Promise<InjuredDetailResponse> => {
    const response = await adminFetch(`/injured`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateInjured = async (id: number, formData: FormData): Promise<InjuredDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/injured/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteInjured = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/injured/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportInjured = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/injured/export?token=${token}`, "الجرحى.xlsx");
};

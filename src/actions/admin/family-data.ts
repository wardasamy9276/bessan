import type { FamilyDataListResponse, FamilyDataDetailResponse } from "@/types/admin/family-data";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminFamilyData = async (page: number = 1, per_page: number = 15): Promise<FamilyDataListResponse> => {
    const response = await adminFetch(`/family-data?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createFamilyData = async (formData: FormData): Promise<FamilyDataDetailResponse> => {
    const response = await adminFetch(`/family-data`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateFamilyData = async (id: number, formData: FormData): Promise<FamilyDataDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/family-data/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteFamilyData = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/family-data/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportFamilyData = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/family-data/export?token=${token}`, "بيانات-الأسر.xlsx");
};

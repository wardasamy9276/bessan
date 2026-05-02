import type { ChronicDiseaseListResponse, ChronicDiseaseDetailResponse } from "@/types/admin/chronic-diseases";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminChronicDiseases = async (page: number = 1, per_page: number = 15): Promise<ChronicDiseaseListResponse> => {
    const response = await adminFetch(`/chronic-diseases?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createChronicDisease = async (formData: FormData): Promise<ChronicDiseaseDetailResponse> => {
    const response = await adminFetch(`/chronic-diseases`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateChronicDisease = async (id: number, formData: FormData): Promise<ChronicDiseaseDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/chronic-diseases/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteChronicDisease = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/chronic-diseases/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportChronicDiseases = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/chronic-diseases/export?token=${token}`, "الأمراض-المزمنة.xlsx");
};

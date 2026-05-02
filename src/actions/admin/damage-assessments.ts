import type { DamageAssessmentListResponse, DamageAssessmentDetailResponse } from "@/types/admin/damage-assessments";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminDamageAssessments = async (page: number = 1, per_page: number = 15): Promise<DamageAssessmentListResponse> => {
    const response = await adminFetch(`/damage-assessments?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createDamageAssessment = async (formData: FormData): Promise<DamageAssessmentDetailResponse> => {
    const response = await adminFetch(`/damage-assessments`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateDamageAssessment = async (id: number, formData: FormData): Promise<DamageAssessmentDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/damage-assessments/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteDamageAssessment = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/damage-assessments/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportDamageAssessments = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/damage-assessments/export?token=${token}`, "تقييم-الأضرار.xlsx");
};

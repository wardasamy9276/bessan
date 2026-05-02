import type { InstitutionBeneficiaryListResponse, InstitutionBeneficiaryDetailResponse } from "@/types/admin/institution-beneficiaries";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminInstitutionBeneficiaries = async (page: number = 1, per_page: number = 15): Promise<InstitutionBeneficiaryListResponse> => {
    const response = await adminFetch(`/institution-beneficiaries?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createInstitutionBeneficiary = async (formData: FormData): Promise<InstitutionBeneficiaryDetailResponse> => {
    const response = await adminFetch(`/institution-beneficiaries`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateInstitutionBeneficiary = async (id: number, formData: FormData): Promise<InstitutionBeneficiaryDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/institution-beneficiaries/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteInstitutionBeneficiary = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/institution-beneficiaries/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportInstitutionBeneficiaries = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/institution-beneficiaries/export?token=${token}`, "مستفيدي-المؤسسة.xlsx");
};

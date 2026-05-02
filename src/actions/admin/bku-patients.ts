import type { BkuPatientListResponse, BkuPatientDetailResponse } from "@/types/admin/bku-patients";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminBkuPatients = async (page: number = 1, per_page: number = 15): Promise<BkuPatientListResponse> => {
    const response = await adminFetch(`/bku-patients?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createBkuPatient = async (formData: FormData): Promise<BkuPatientDetailResponse> => {
    const response = await adminFetch(`/bku-patients`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateBkuPatient = async (id: number, formData: FormData): Promise<BkuPatientDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/bku-patients/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteBkuPatient = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/bku-patients/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportBkuPatients = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/bku-patients/export?token=${token}`, "مرضى-bku.xlsx");
};

import type { DisabledPersonListResponse, DisabledPersonDetailResponse } from "@/types/admin/disabled-persons";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminDisabledPersons = async (page: number = 1, per_page: number = 15): Promise<DisabledPersonListResponse> => {
    const response = await adminFetch(`/disabled-persons?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createDisabledPerson = async (formData: FormData): Promise<DisabledPersonDetailResponse> => {
    const response = await adminFetch(`/disabled-persons`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateDisabledPerson = async (id: number, formData: FormData): Promise<DisabledPersonDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/disabled-persons/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteDisabledPerson = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/disabled-persons/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportDisabledPersons = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/disabled-persons/export?token=${token}`, "ذوي-الاحتياجات-الخاصة.xlsx");
};

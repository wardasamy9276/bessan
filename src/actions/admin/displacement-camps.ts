"use server"

import type { DisplacementCampListResponse, DisplacementCampDetailResponse } from "@/types/admin/displacement-camps";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminDisplacementCamps = async (page: number = 1, per_page: number = 15): Promise<DisplacementCampListResponse> => {
    const response = await adminFetch(`/displacement-camps?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createDisplacementCamp = async (formData: FormData): Promise<DisplacementCampDetailResponse> => {
    const response = await adminFetch(`/displacement-camps`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const updateDisplacementCamp = async (id: number, formData: FormData): Promise<DisplacementCampDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/displacement-camps/${id}`, {
        method: "POST",
        body: formData,
    }, true);
    const data = await response.json();
    return data;
};

export const deleteDisplacementCamp = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/displacement-camps/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};



export const exportDisplacementCamps = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/displacement-camps/export?token=${token}`, "مخيمات-النزوح.xlsx");
};

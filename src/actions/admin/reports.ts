import type { AdminReportDetailResponse, AdminReportsResponse } from "@/types/admin/reports";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminReports = async (page: number = 1, per_page: number = 10): Promise<AdminReportsResponse> => {
    const response = await adminFetch(`/reports/all?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
}

export const createReport = async (formData: FormData): Promise<AdminReportDetailResponse> => {
    const response = await adminFetch(`/reports`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const updateReport = async (id: number, formData: FormData): Promise<AdminReportDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/reports/${id}`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const deleteReport = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/reports/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();
    return data;
}

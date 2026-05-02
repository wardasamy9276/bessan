import type { ChildrensDepartmentListResponse, ChildrensDepartmentDetailResponse, ChildrensDepartmentFormData } from "@/types/admin/childrens-department";
import type { BaseResponse } from "@/types/pagination";
import { downloadExcel } from "@/utils/exportExcel";
import { adminFetch } from "@/utils/adminApi";

const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminChildrensDepartment = async (page: number = 1, per_page: number = 15): Promise<ChildrensDepartmentListResponse> => {
    const response = await adminFetch(`/children-department?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
};

export const createChildrensDepartment = async (formData: ChildrensDepartmentFormData): Promise<ChildrensDepartmentDetailResponse> => {
    const response = await adminFetch(`/children-department`, {
        method: "POST",
        body: JSON.stringify(formData),
    });
    const data = await response.json();
    return data;
};

export const updateChildrensDepartment = async (id: number, formData: ChildrensDepartmentFormData): Promise<ChildrensDepartmentDetailResponse> => {
    const response = await adminFetch(`/children-department/${id}`, {
        method: "PUT",
        body: JSON.stringify(formData),
    });
    const data = await response.json();
    return data;
};

export const deleteChildrensDepartment = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/children-department/${id}`, { method: "DELETE" });
    const data = await response.json();
    return data;
};

export const exportChildrensDepartment = async (): Promise<void> => {
    const token = localStorage.getItem('adminToken');
    return downloadExcel(`${apiUrl}/children-department/export?token=${token}`, "قسم-الأطفال.xlsx");
};

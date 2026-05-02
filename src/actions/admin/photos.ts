import type { AdminPhotoDetailResponse, AdminPhotoResponse } from "@/types/admin/photos";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminPhotos = async (page: number = 1, per_page: number = 24): Promise<AdminPhotoResponse> => {
    const response = await adminFetch(`/photos_documentaries?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
}

export const createPhoto = async (formData: FormData): Promise<AdminPhotoDetailResponse> => {
    const response = await adminFetch(`/photos_documentaries`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const deletePhoto = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/photos_documentaries/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();
    return data;
}

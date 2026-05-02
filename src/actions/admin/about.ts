import type { AdminAboutDetailResponse, AdminAboutResponse } from "@/types/admin/about";
import { adminFetch } from "@/utils/adminApi";

export const getAdminAbout = async (): Promise<AdminAboutResponse> => {
    const response = await adminFetch(`/about`);
    return await response.json();
}

export const getAboutUs = getAdminAbout;

export const updateAbout = async (id: number | undefined, formData: FormData): Promise<AdminAboutDetailResponse> => {
    formData.append("_method", "PUT");
    // Since the backend handles singleton behavior, we can pass a dummy ID (0) if none exists
    const url = id ? `/about/${id}` : `/about/0`;
    const response = await adminFetch(url, {
        method: "POST",
        body: formData,
    }, true);
    return await response.json();
}

export const updateAboutUs = updateAbout;

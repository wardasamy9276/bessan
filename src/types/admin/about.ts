import type { BaseResponse, ApiResponse } from "../pagination";

export interface AboutUs {
    id: number;
    description_ar: string;
    description_en: string;
    image?: string;
    created_at?: string;
    updated_at?: string;
}

export interface AboutUsFormData {
    id?: number;
    description_ar: string;
    description_en: string;
    image?: FileList | null;
}

export type AdminAboutResponse = ApiResponse<AboutUs>;
export type AdminAboutDetailResponse = ApiResponse<AboutUs> | BaseResponse;

export interface AboutUsStore {


    getAboutUsData: () => Promise<AboutUs | undefined>;
    updateData: (formData: AboutUsFormData) => Promise<BaseResponse>;
}

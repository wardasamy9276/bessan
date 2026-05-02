import type { BaseResponse } from "../pagination";

export interface AlertJob {
    id: number;
    text_ar: string;
    text_en: string;
    url: string;
    is_active: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface AlertJobFormData {
    text_ar: string;
    text_en: string;
    url: string;
    is_active: boolean;
}

export interface AlertJobResponse extends BaseResponse {
    data: AlertJob;
}

import type { BaseResponse } from "../pagination";


export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export interface ContactClientStore {
    handleCreateContactMessage: (formData: ContactFormData) => Promise<BaseResponse>;
}
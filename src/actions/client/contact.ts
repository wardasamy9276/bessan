"use server"
import type { ContactFormData } from "@/types/client/contact";
const apiUrl = import.meta.env.VITE_API_URL;


export const createContactMessage = async (formData: ContactFormData, lang: string) => {
    const response = await fetch(`${apiUrl}/contacts`, {
        method: 'POST',
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
    });
    const data = await response.json();
    return data;
};

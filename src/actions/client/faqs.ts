"use server"

const apiUrl = import.meta.env.VITE_API_URL;

export const getFaqs = async (lang: string) => {
    const response = await fetch(`${apiUrl}/faqs`, {
        headers: {
            "Accept-Language": lang,
            "Content-Type": "application/json",
        }
    });
    return await response.json();
}

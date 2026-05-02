"use server"

const apiUrl = import.meta.env.VITE_API_URL;

export const getOurImpact = async (lang: string) => {
    const response = await fetch(`${apiUrl}/our-impact`, {
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        }
    });
    const data = await response.json();
    return data;
}

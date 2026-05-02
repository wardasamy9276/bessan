"use server"

const apiUrl = import.meta.env.VITE_API_URL;

export const getReports = async (lang: string, page: number = 1, per_page: number = 10) => {

    const response = await fetch(`${apiUrl}/reports?page=${page}&per_page=${per_page}`, {
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        }
    });
    const data = await response.json();
    return data;

}
"use server"

const apiUrl = import.meta.env.VITE_API_URL;

export const getPrograms = async (lang: string, page: number = 1, per_page: number = 10) => {
    const response = await fetch(`${apiUrl}/programs?page=${page}&per_page=${per_page}`, {
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        }
    });

    const data = await response.json();
    return data;
}

export const getProgram = async (id: string | number, lang: string, page: number = 1, per_page: number = 6) => {
    const response = await fetch(`${apiUrl}/programs/${id}?page=${page}&per_page=${per_page}`, {
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        }
    });
    const data = await response.json();
    return data;
}

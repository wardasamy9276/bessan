"use server"

const apiUrl = import.meta.env.VITE_API_URL;

export const getProject = async (id: string | number, lang: string, page: number = 1, per_page: number = 6) => {
    const response = await fetch(`${apiUrl}/projects/${id}?page=${page}&per_page=${per_page}`, {
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        }
    });
    const data = await response.json();
    return data;
}

export const getProjects = async (lang: string, page?: number) => {
    const response = await fetch(`${apiUrl}/projects?page=${page}&`, {
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        }
    });
    const data = await response.json();

    return data;
}

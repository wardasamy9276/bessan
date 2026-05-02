"use server"

const apiUrl = import.meta.env.VITE_API_URL;


export const getDocumentaries = async (page: number = 1, per_page: number = 10) => {
    const response = await fetch(`${apiUrl}/photos_documentaries?page=${page}&per_page=${per_page}`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
    const data = await response.json();
    return data;
}

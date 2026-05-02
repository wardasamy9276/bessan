"use server"

const apiUrl = import.meta.env.VITE_API_URL;


export const getPartners = async () => {
    const response = await fetch(`${apiUrl}/partners`);
    const data = await response.json();
    return data;
}

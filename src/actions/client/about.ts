const apiUrl = import.meta.env.VITE_API_URL;

export const getAboutUs = async (lang: string) => {
    const response = await fetch(`${apiUrl}/about`, {
        headers: {
            'Accept-Language': lang,
            'Content-Type': 'application/json',
        }
    });

    const data = await response.json();
    return data;
}

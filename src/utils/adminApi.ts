const apiUrl = import.meta.env.VITE_API_URL;

export const getAdminHeaders = (isFormData: boolean = false) => {
    const token = localStorage.getItem('adminToken');
    const headers: Record<string, string> = {
        "Accept": "application/json",
        "Authorization": `Bearer ${token}`,
    };

    if (!isFormData) {
        headers["Content-Type"] = "application/json";
    }

    return headers;
};

export const adminFetch = async (endpoint: string, options: RequestInit = {}, isFormData: boolean = false) => {
    const url = endpoint.startsWith('http') ? endpoint : `${apiUrl}${endpoint}`;
    
    const headers = {
        ...getAdminHeaders(isFormData),
        ...(options.headers || {}),
    };

    const response = await fetch(url, {
        ...options,
        headers,
    });

    // If unauthorized, we might want to handle logout here, 
    // but usually it's handled by the store or layout.
    
    return response;
};

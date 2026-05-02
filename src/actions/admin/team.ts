import type { AdminTeamDetailResponse, AdminTeamResponse } from "@/types/admin/team";
import type { BaseResponse } from "@/types/pagination";
import { adminFetch } from "@/utils/adminApi";

export const getAdminTeams = async (page: number = 1, per_page: number = 15): Promise<AdminTeamResponse> => {
    const response = await adminFetch(`/teams?page=${page}&per_page=${per_page}`);
    const data = await response.json();
    return data;
}

export const createTeam = async (formData: FormData): Promise<AdminTeamDetailResponse> => {
    const response = await adminFetch(`/teams`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const updateTeam = async (id: number, formData: FormData): Promise<AdminTeamDetailResponse> => {
    formData.append("_method", "PUT");
    const response = await adminFetch(`/teams/${id}`, {
        method: "POST",
        body: formData,
    }, true);

    const data = await response.json();
    return data;
}

export const deleteTeam = async (id: number): Promise<BaseResponse> => {
    const response = await adminFetch(`/teams/${id}`, {
        method: "DELETE",
    });

    const data = await response.json();
    return data;
}

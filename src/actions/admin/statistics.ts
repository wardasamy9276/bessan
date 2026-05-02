import type { DashboardStatistics, LatestItems } from "@/types/admin/statistics";
import { adminFetch } from "@/utils/adminApi";

export async function getStatistics(): Promise<DashboardStatistics> {
    const response = await adminFetch(`/statistics`);
    const data = await response.json();
    return data;
}

export async function getLatestItems(): Promise<LatestItems> {
    const response = await adminFetch(`/statistics/latest`);
    const data = await response.json();
    return data;
}

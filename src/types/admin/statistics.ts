import type { ReactNode } from "react";
import type { BaseResponse } from "../pagination";

export interface DashboardStatistics extends BaseResponse {
    data: {
        "الاخبار": number;
        "النشاطات": number;
        "المشاريع": number;
        "البرامج": number;
        "الفرق": number;
        "الشركاء": number;
        "الصور والوثائقيات": number;
        "التقارير": number;
        "رسائل الدعم": number;
    };
    pagination: null | Record<string, unknown>;
}

export interface LatestItems extends BaseResponse {
    data: {
        news: { id: number; name: string | null };
        activities: { id: number; name: string | null };
        projects: { id: number; name: string | null };
        programs: { id: number; name: string | null };
        teams: { id: number; name: string | null };
        partners: { id: number; name: string | null };
        photos_documentaries: { id: number; name: string | null };
        reports: { id: number; name: string | null };
    };
    pagination: null | Record<string, unknown>;
}


export interface StatsCardProps {
    label: string;
    value: string | number;
    icon: ReactNode;
    color: string;
    bgColor: string;
}

interface ProcessedStat {
    label: string;
    value: number;
    icon: React.ReactNode;
    color: string;
    bgColor: string;
}

interface ProcessedActivity {
    id: string;
    text: string;
    color: 'success' | 'info' | 'warning' | 'danger';
}

export interface StatisticsAdminStore {
    stats: ProcessedStat[];
    latestActivities: ProcessedActivity[];
    getStatistics: () => Promise<DashboardStatistics>;
    getLatestItems: () => Promise<LatestItems>;
    setStats: (data: DashboardStatistics | undefined) => void;
    setLatestActivities: (data: LatestItems | undefined) => void;
}
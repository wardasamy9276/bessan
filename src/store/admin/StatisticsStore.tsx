import { create } from "zustand";
import { getLatestItems, getStatistics } from "@/actions/admin/statistics";
import { ITEM_LABELS, STATS_CONFIG } from "@/data/statisticsAdminData";
import type { StatisticsAdminStore } from "@/types/admin/statistics";
import { MdAdd } from "react-icons/md";



const useStatisticsAdminStore = create<StatisticsAdminStore>((set) => ({
    stats: [],
    latestActivities: [],

    getStatistics: async () => {
        const result = await getStatistics()
        return result
    },

    getLatestItems: async () => {
        const result = await getLatestItems()
        return result
    },

    setStats: (statsData) => {
        const stats = statsData?.data ? Object.entries(statsData.data).map(([key, value]) => {
            const config = STATS_CONFIG[key] || { icon: <MdAdd />, color: '#ccc', bgColor: 'rgba(0,0,0,0.05)' };
            return {
                label: key,
                value: value as number,
                ...config,
            };
        }) : [];
        set({ stats });
    },

    setLatestActivities: (latestItemsData) => {
        const latestActivities = latestItemsData?.data ? Object.entries(latestItemsData.data)
            .filter(([, item]) => item && item.name)
            .map(([key, item]) => {
                const config = ITEM_LABELS[key] || { label: 'تحديث جديد', color: 'info' as const };
                return {
                    id: `${key}-${item.id}`,
                    text: `${config.label}: ${item.name}`,
                    color: config.color,
                };
            }) : [];
        set({ latestActivities });
    }

}))

export default useStatisticsAdminStore

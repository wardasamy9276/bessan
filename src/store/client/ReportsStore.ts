import { create } from "zustand";
import { useLanguageStore } from "../languageStore";
import { getReports } from "@/actions/client/reports";
import type { ReportsClientStore } from "@/types/client/reports";




const useReportsClientStore = create<ReportsClientStore>((set, get) => ({
    reports: [],
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 0,
        from: 0,
        to: 0,
    },

    handleGetReports: async (page: number) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const per_page = get().meta.per_page;
            const data = await getReports(lang, page, per_page);
            set({
                reports: data.data,
                meta: data.pagination || get().meta
            });
            return data;
        } catch {
            return { status: 'error', data: [], pagination: get().meta };
        }
    },

    setPage: async (page: number) => {
        await get().handleGetReports(page);
    },

}));

export default useReportsClientStore;
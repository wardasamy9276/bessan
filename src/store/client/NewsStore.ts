import { create } from "zustand";
import { useLanguageStore } from "../languageStore";
import { getNews, getSingleNews } from "@/actions/client/news";
import type { NewsClientStore } from "@/types/client/news";

const useNewsClientStore = create<NewsClientStore>((set, get) => ({
    news: [],
    newsDetail: null,
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
        from: 0,
        to: 0,
    },

    handleGetNews: async (page: number = 1) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const per_page = get().meta.per_page;
            const data = await getNews(lang, page, per_page);
            set({
                news: data.data,
                meta: data.pagination || get().meta
            });
            return data;
        } catch {
            return { status: 'error', data: [], pagination: get().meta };
        }
    },

    handleGetSingleNews: async (id: string | number) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const data = await getSingleNews(id, lang);
            set({
                newsDetail: data.data,
            });
            return data;
        } catch {
            return { status: 'error', data: null, pagination: null };
        }
    },

    setPage: async (page: number) => {
        await get().handleGetNews(page);
    },
}));

export default useNewsClientStore;

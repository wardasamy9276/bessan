import { create } from "zustand";
import { useLanguageStore } from "../languageStore";
import { getPrograms, getProgram } from "@/actions/client/programs";
import type { ProgramsClientStore } from "@/types/client/projects";

const useProgramsClientStore = create<ProgramsClientStore>((set, get) => ({
    programs: [],
    programDetail: null,
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
        from: 0,
        to: 0,
    },
    programDetailMeta: {
        current_page: 1,
        last_page: 1,
        per_page: 6,
        total: 0,
        from: 0,
        to: 0,
    },

    handleGetPrograms: async (page: number = 1) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const per_page = get().meta.per_page;
            const data = await getPrograms(lang, page, per_page);
            set({
                programs: data.data,
                meta: data.pagination || get().meta
            });
            return data;
        } catch {
            return { data: [], pagination: null };
        }
    },

    handleGetProgram: async (id: string | number, page: number = 1) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const per_page = get().programDetailMeta?.per_page || 6;
            const data = await getProgram(id, lang, page, per_page);
            set({
                programDetail: data.data,
                programDetailMeta: data.pagination || get().programDetailMeta,
            });
            return data;
        } catch {
            return { status: 'error', data: null, pagination: null };
        }
    },

    setPage: async (page: number) => {
        await get().handleGetPrograms(page);
    },
}));


export default useProgramsClientStore;

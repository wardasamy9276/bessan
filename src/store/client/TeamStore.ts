import { create } from "zustand";
import { useLanguageStore } from "../languageStore";
import { getTeam } from "@/actions/client/team";
import type { TeamClientStore } from "@/types/client/teamMembers";


const useTeamClientStore = create<TeamClientStore>((set, get) => ({
    team: [],
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 0,
        from: 0,
        to: 0,
    },

    handleGetTeam: async (page: number) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const per_page = get().meta.per_page;
            const data = await getTeam(lang, page, per_page);
            set({
                team: data.data,
                meta: data.pagination || get().meta
            });
            return data;
        } catch {
            return { status: 'error', data: [], pagination: get().meta };
        }
    },

    setPage: async (page: number) => {
        await get().handleGetTeam(page);
    },

}));

export default useTeamClientStore;
import { create } from "zustand";
import { useLanguageStore } from "../languageStore";
import { getOurImpact } from "@/actions/client/impact";
import type { OurImpactStore } from "@/types/client/impact";

const useOurImpactStore = create<OurImpactStore>((set) => ({
    impact: null,

    handleGetOurImpact: async () => {
        try {
            const lang = useLanguageStore.getState().lang;
            const data = await getOurImpact(lang);
            set({ impact: data.data });
            return data;
        } catch {
            return { data: null };
        }
    },
}));

export default useOurImpactStore;

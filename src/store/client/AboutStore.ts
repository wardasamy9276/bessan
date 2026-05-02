import { create } from "zustand";
import { useLanguageStore } from "../languageStore";
import { getAboutUs } from "@/actions/client/about";
import type { AboutClientStore } from "@/types/client/about";

const useAboutClientStore = create<AboutClientStore>((set) => ({
    aboutData: null,

    handleGetAboutUs: async () => {
        const lang = useLanguageStore.getState().lang;
        const data = await getAboutUs(lang);
        set({
            aboutData: data.data,
        });
        return data;
    },
}));

export default useAboutClientStore;

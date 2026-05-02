import { create } from "zustand";
import { useLanguageStore } from "../languageStore";
import { getProject, getProjects } from "@/actions/client/projects";
import type { ProjectsClientStore } from "@/types/client/projects";


const useProjectsClientStore = create<ProjectsClientStore>((set, get) => ({
    projects: [],
    project: null,
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 6,
        total: 0,
        from: 0,
        to: 0,
    },
    projectDetailMeta: {
        current_page: 1,
        last_page: 1,
        per_page: 6,
        total: 0,
        from: 0,
        to: 0,
    },

    handleGetProjects: async (page: number = 1) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const data = await getProjects(lang, page);
            set({ projects: data.data, meta: data.pagination || get().meta });
            console.log(data)
            return data;
        } catch {
            return { data: [], pagination: null };
        }

    },

    handleGetProject: async (id: string | number, page: number = 1) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const per_page = get().projectDetailMeta.per_page;
            const data = await getProject(id, lang, page, per_page);
            set({
                project: data.data,
                projectDetailMeta: data.pagination || get().projectDetailMeta
            });
            return data;
        } catch {
            return { status: 'error', data: null, pagination: null };
        }
    },

    setPage: async (page: number) => {
        await get().handleGetProjects(page);
    },
}));


export default useProjectsClientStore;

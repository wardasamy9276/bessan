import { getDocumentaries } from "@/actions/client/documentaries";
import type { DocumentariesClientStore } from "@/types/client/documentaries";
import { create } from "zustand";



const useDocumentariesClientStore = create<DocumentariesClientStore>((set, get) => ({
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 0,
        from: 0,
        to: 0,
    },
    documentaries: [],
    handleGetDocumentaries: async (page: number = 1) => {
        try {
            const per_page = get().meta.per_page;
            const response = await getDocumentaries(page, per_page);
            set({ documentaries: response.data, meta: response.pagination || get().meta });
            return response;
        } catch {
            return { status: 'error', data: [], pagination: get().meta };
        }
    },


    setPage: async (page: number) => {
        await get().handleGetDocumentaries(page);
    },
}))

export default useDocumentariesClientStore;

import { getPartners } from "@/actions/client/partners";
import type { PartnerClientStore } from "@/types/client/partners";
import { create } from "zustand";




const usePartnersClientStore = create<PartnerClientStore>()(() => ({

    handleGetPartners: async () => {
        const response = await getPartners();
        return response;
    }

}));

export default usePartnersClientStore;

import { create } from "zustand";
import type { ContactClientStore, ContactFormData } from "@/types/client/contact";
import { createContactMessage } from "@/actions/client/contact";
import { useLanguageStore } from "../languageStore";
import toast from "react-hot-toast";



const useContactClientStore = create<ContactClientStore>()(() => ({

    handleCreateContactMessage: async (formData: ContactFormData) => {
        try {
            const lang = useLanguageStore.getState().lang;
            const response = await createContactMessage(formData, lang);
            if (response.status === "success") {
                toast.success(response.message);
            } else {
                toast.error(response.message);
            }
            return response;
        } catch {
            toast.error(useLanguageStore.getState().lang === 'ar' ? 'حدث خطأ غير متوقع' : 'An unexpected error occurred');
            return { status: 'error', message: 'Unexpected error' };
        }
    }

}));

export default useContactClientStore;

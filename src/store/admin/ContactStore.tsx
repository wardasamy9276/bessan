import { create } from 'zustand';
import type { ContactAdminStore } from '@/types/admin/contacts';
import { getAdminContacts, deleteContact } from '@/actions/admin/contacts';
import toast from 'react-hot-toast';

const useContactAdminStore = create<ContactAdminStore>((set, get) => ({
    contacts: [],
    selected: null,
    isDeleteModalOpen: false,
    itemToDelete: null,

    setSelected: (item) => set({ selected: item }),
    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),

    handleGetContacts: async () => {

        const response = await getAdminContacts();
        if (response.status === "success") {
            set({ contacts: response.data || [] });
        }
        return response;

    },

    handleDeleteContact: async (id) => {
        try {
            const response = await deleteContact(id);
            if (response.status === 'success') {
                toast.success(response.message || "تم حذف الرسالة بنجاح");
                get().handleGetContacts();
                get().closeDeleteModal();
                set({ selected: null });
            } else {
                toast.error(response.message || "حدث خطأ أثناء الحذف");
            }
            return response;
        } catch {
            toast.error("حدث خطأ أثناء الحذف");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    }
}));

export default useContactAdminStore;

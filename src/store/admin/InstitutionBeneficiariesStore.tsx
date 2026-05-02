import { create } from 'zustand';
import type { InstitutionBeneficiariesStore, InstitutionBeneficiaryFormData } from '@/types/admin/institution-beneficiaries';
import { getAdminInstitutionBeneficiaries, createInstitutionBeneficiary, updateInstitutionBeneficiary, deleteInstitutionBeneficiary, exportInstitutionBeneficiaries } from '@/actions/admin/institution-beneficiaries';
import toast from 'react-hot-toast';

const DEFAULT_META = { current_page: 1, last_page: 1, per_page: 15, total: 0, from: 0, to: 0 };

const useInstitutionBeneficiariesStore = create<InstitutionBeneficiariesStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    items: [],
    meta: DEFAULT_META,

    openAdd: () => set({ isModalOpen: true, editingItem: null }),
    openEdit: (item) => set({ isModalOpen: true, editingItem: item }),
    closeModal: () => set({ isModalOpen: false, editingItem: null }),
    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),
    setPage: (page) => set((s) => ({ meta: { ...s.meta, current_page: page } })),

    handleGetItems: async (page = 1) => {
        const res = await getAdminInstitutionBeneficiaries(page, get().meta.per_page);
        if (res.status === 'success') set({ items: res.data, meta: res.pagination });
        return res;
    },

    handleCreateItem: async (data: InstitutionBeneficiaryFormData) => {
        try {
            const formData = new FormData();
            Object.entries(data).forEach(([k, v]) => {
                if (v !== undefined && v !== null) {
                    const value = (typeof v === 'object') ? JSON.stringify(v) : String(v);
                    formData.append(k, value);
                }
            });
            const res = await createInstitutionBeneficiary(formData);
            if (res.status === 'success') { toast.success(res.message || 'تمت الإضافة بنجاح'); get().handleGetItems(1); get().closeModal(); }
            else toast.error(res.message || 'حدث خطأ');
            return res;
        } catch {
            toast.error('حدث خطأ أثناء الإضافة');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateItem: async (id, data: InstitutionBeneficiaryFormData) => {
        try {
            const formData = new FormData();
            Object.entries(data).forEach(([k, v]) => {
                if (v !== undefined && v !== null) {
                    const value = (typeof v === 'object') ? JSON.stringify(v) : String(v);
                    formData.append(k, value);
                }
            });
            const res = await updateInstitutionBeneficiary(id, formData);
            if (res.status === 'success') { toast.success(res.message || 'تم التعديل بنجاح'); get().handleGetItems(get().meta.current_page); get().closeModal(); }
            else toast.error(res.message || 'حدث خطأ');
            return res;
        } catch {
            toast.error('حدث خطأ أثناء التعديل');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeleteItem: async (id) => {
        try {
            const res = await deleteInstitutionBeneficiary(id);
            if (res.status === 'success') { toast.success(res.message || 'تم الحذف بنجاح'); get().handleGetItems(get().meta.current_page); get().closeDeleteModal(); }
            else toast.error(res.message || 'حدث خطأ');
            return res;
        } catch {
            toast.error('حدث خطأ أثناء الحذف');
            return { status: 'error', message: 'حدث خطأ أثناء الحذف' };
        }
    },

    handleExport: async () => {
        await exportInstitutionBeneficiaries();
    },
}));

export default useInstitutionBeneficiariesStore;

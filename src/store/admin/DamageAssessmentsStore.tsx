import { create } from 'zustand';
import type { DamageAssessmentsStore, DamageAssessmentFormData } from '@/types/admin/damage-assessments';
import { getAdminDamageAssessments, createDamageAssessment, updateDamageAssessment, deleteDamageAssessment, exportDamageAssessments } from '@/actions/admin/damage-assessments';
import toast from 'react-hot-toast';

const DEFAULT_META = { current_page: 1, last_page: 1, per_page: 15, total: 0, from: 0, to: 0 };

const useDamageAssessmentsStore = create<DamageAssessmentsStore>((set, get) => ({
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
        const res = await getAdminDamageAssessments(page, get().meta.per_page);
        if (res.status === 'success') set({ items: res.data, meta: res.pagination });
        return res;
    },

    handleCreateItem: async (data: DamageAssessmentFormData) => {
        try {
            const formData = new FormData();
            Object.entries(data).forEach(([k, v]) => {
                if (v instanceof FileList && v.length > 0) formData.append(k, v[0]);
                else if (v !== undefined && v !== null && !(v instanceof FileList)) formData.append(k, String(v));
            });
            const res = await createDamageAssessment(formData);
            if (res.status === 'success') { toast.success(res.message || 'تمت الإضافة بنجاح'); get().handleGetItems(1); get().closeModal(); }
            else toast.error(res.message || 'حدث خطأ');
            return res;
        } catch {
            toast.error('حدث خطأ أثناء الإضافة');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateItem: async (id, data: DamageAssessmentFormData) => {
        try {
            const formData = new FormData();
            Object.entries(data).forEach(([k, v]) => {
                if (v instanceof FileList && v.length > 0) formData.append(k, v[0]);
                else if (v !== undefined && v !== null && !(v instanceof FileList)) formData.append(k, String(v));
            });
            const res = await updateDamageAssessment(id, formData);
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
            const res = await deleteDamageAssessment(id);
            if (res.status === 'success') { toast.success(res.message || 'تم الحذف بنجاح'); get().handleGetItems(get().meta.current_page); get().closeDeleteModal(); }
            else toast.error(res.message || 'حدث خطأ');
            return res;
        } catch {
            toast.error('حدث خطأ أثناء الحذف');
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleExport: async () => {
        await exportDamageAssessments();
    },
}));

export default useDamageAssessmentsStore;

import { create } from 'zustand';
import type { TeamAdminStore } from '@/types/admin/team';
import { getAdminTeams, createTeam, updateTeam, deleteTeam } from '@/actions/admin/team';
import toast from 'react-hot-toast';

const useTeamAdminStore = create<TeamAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    team: [],
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 0,
        from: 0,
        to: 0,
    },

    openAdd: () => set({ isModalOpen: true, editingItem: null }),
    openEdit: (item) => set({ isModalOpen: true, editingItem: item }),
    closeModal: () => set({ isModalOpen: false, editingItem: null }),

    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),

    setPage: (page) => set((state) => ({ meta: { ...state.meta, current_page: page } })),

    handleGetTeam: async (page = 1) => {

        const response = await getAdminTeams(page);
        if (response.status === "success") {

            set({ team: response.data, meta: response.pagination });
        }
        return response;

    },

    handleCreateTeam: async (data) => {
        try {
            const formData = new FormData();
            formData.append('name_ar', data.name_ar);
            formData.append('name_en', data.name_en);
            formData.append('position_ar', data.position_ar);
            formData.append('position_en', data.position_en);
            formData.append('degree_ar', data.degree_ar);
            formData.append('degree_en', data.degree_en);
            formData.append('job_title_ar', data.job_title_ar);
            formData.append('job_title_en', data.job_title_en);

            if (data.image && data.image.length > 0) {
                formData.append('image', data.image[0]);
            }

            const response = await createTeam(formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم إضافة العضو بنجاح");
                get().handleGetTeam(1);
                get().closeModal();
            } else {
                toast.error(response.message || "حدث خطأ أثناء الإضافة");
            }
            return response;
        } catch {
            toast.error("حدث خطأ أثناء الإضافة");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateTeam: async (id, data) => {
        try {
            const formData = new FormData();
            formData.append('name_ar', data.name_ar);
            formData.append('name_en', data.name_en);
            formData.append('position_ar', data.position_ar);
            formData.append('position_en', data.position_en);
            formData.append('degree_ar', data.degree_ar);
            formData.append('degree_en', data.degree_en);
            formData.append('job_title_ar', data.job_title_ar);
            formData.append('job_title_en', data.job_title_en);

            if (data.image && data.image.length > 0) {
                formData.append('image', data.image[0]);
            }

            const response = await updateTeam(id, formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم تعديل العضو بنجاح");
                get().handleGetTeam(get().meta.current_page);
                get().closeModal();
            } else {
                toast.error(response.message || "حدث خطأ أثناء التعديل");
            }
            return response;
        } catch {
            toast.error("حدث خطأ أثناء التعديل");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeleteTeam: async (id) => {
        try {
            const response = await deleteTeam(id);
            if (response.status === 'success') {
                toast.success(response.message || "تم حذف العضو بنجاح");
                get().handleGetTeam(get().meta.current_page);
                get().closeDeleteModal();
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

export default useTeamAdminStore;

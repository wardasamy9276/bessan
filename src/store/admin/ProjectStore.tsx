import { create } from 'zustand';
import type { ProjectAdminStore } from '@/types/admin/projects';
import { getAdminProjects, createProject, updateProject, deleteProject } from '@/actions/admin/projects';
import toast from 'react-hot-toast';

const useProjectAdminStore = create<ProjectAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    projects: [],
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 10,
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

    handleGetProjects: async (page = 1) => {

        const response = await getAdminProjects(page);
        if (response.status === "success") {
            set({ projects: response.data, meta: response.pagination });
        }
        return response;

    },

    handleCreateProject: async (data) => {
        try {
            const formData = new FormData();
            formData.append('program_id', data.program_id.toString());
            formData.append('name_ar', data.name_ar);
            formData.append('name_en', data.name_en);
            formData.append('duration_ar', data.duration_ar);
            formData.append('duration_en', data.duration_en);
            formData.append('target_area_ar', data.target_area_ar);
            formData.append('target_area_en', data.target_area_en);
            formData.append('donor_name_ar', data.donor_name_ar);
            formData.append('donor_name_en', data.donor_name_en);
            formData.append('target_group_ar', data.target_group_ar);
            formData.append('target_group_en', data.target_group_en);
            formData.append('description_ar', data.description_ar);
            formData.append('description_en', data.description_en);

            if (data.images && data.images.length > 0) {
                Array.from(data.images).forEach(file => {
                    formData.append('images[]', file);
                });
            }

            const response = await createProject(formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم إضافة المشروع بنجاح");
                get().handleGetProjects(1);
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

    handleUpdateProject: async (id, data) => {
        try {
            const formData = new FormData();
            formData.append('program_id', data.program_id.toString());
            formData.append('name_ar', data.name_ar);
            formData.append('name_en', data.name_en);
            formData.append('duration_ar', data.duration_ar);
            formData.append('duration_en', data.duration_en);
            formData.append('target_area_ar', data.target_area_ar);
            formData.append('target_area_en', data.target_area_en);
            formData.append('donor_name_ar', data.donor_name_ar);
            formData.append('donor_name_en', data.donor_name_en);
            formData.append('target_group_ar', data.target_group_ar);
            formData.append('target_group_en', data.target_group_en);
            formData.append('description_ar', data.description_ar);
            formData.append('description_en', data.description_en);

            if (data.images && data.images.length > 0) {
                Array.from(data.images).forEach(file => {
                    formData.append('images[]', file);
                });
            }

            const response = await updateProject(id, formData);
            if (response.status === 'success') {
                toast.success(response.message || "تم تعديل المشروع بنجاح");
                get().handleGetProjects(get().meta.current_page);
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

    handleDeleteProject: async (id) => {
        try {
            const response = await deleteProject(id);
            if (response.status === 'success') {
                toast.success(response.message || "تم حذف المشروع بنجاح");
                get().handleGetProjects(get().meta.current_page);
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

export default useProjectAdminStore;

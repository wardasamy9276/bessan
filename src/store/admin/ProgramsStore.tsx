import { create } from "zustand";
import toast from "react-hot-toast";
import type { AdminProgramFormData, ProgramsAdminStore } from "@/types/admin/programs";
import { createProgram, deleteProgram, getAdminPrograms, updateProgram } from "@/actions/admin/programs";


const useProgramsAdminStore = create<ProgramsAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 20,
        total: 0,
        from: 0,
        to: 0,
    },
    programs: [],
    previewUrl: "",
    setPreviewUrl: (url: string) => set({ previewUrl: url }),

    handleGetPrograms: async (page: number) => {
        const per_page = get().meta.per_page;
        const result = await getAdminPrograms(page, per_page);
        if (result.status === "success") {
            set({ meta: result.pagination, programs: result.data });
        }
        return result;
    },

    handleCreateProgram: async (data: AdminProgramFormData) => {
        try {
            const body = new FormData();
            body.append('name_ar', data.name_ar);
            body.append('name_en', data.name_en);
            body.append('description_ar', data.description_ar);
            body.append('description_en', data.description_en);
            body.append('importance_ar', data.importance_ar || '');
            body.append('importance_en', data.importance_en || '');
            body.append('over_goal_ar', data.over_goal_ar || '');
            body.append('over_goal_en', data.over_goal_en || '');

            const jsonFields = [
                'sub_goals_ar', 'sub_goals_en',
                'expected_results_ar', 'expected_results_en',
                'implementation_methodology_ar', 'implementation_methodology_en'
            ];

            jsonFields.forEach(field => {
                const values = data[field as keyof AdminProgramFormData];
                if (Array.isArray(values)) {
                    values.forEach((val, index) => body.append(`${field}[${index}]`, val as string));
                }
            });

            const appendTargetGroup = (field: 'target_group_ar' | 'target_group_en') => {
                if (data[field]) {
                    data[field]?.forEach((item, index) => {
                        body.append(`${field}[${index}][category]`, item.category);
                        body.append(`${field}[${index}][description]`, item.description);
                    });
                }
            };
            appendTargetGroup('target_group_ar');
            appendTargetGroup('target_group_en');

            const appendComponents = (field: 'program_components_ar' | 'program_components_en') => {
                if (data[field]) {
                    data[field]?.forEach((comp, index) => {
                        body.append(`${field}[${index}][title]`, comp.title);
                        comp.items?.forEach((item, i) => body.append(`${field}[${index}][items][${i}]`, item));
                    });
                }
            };
            appendComponents('program_components_ar');
            appendComponents('program_components_en');

            if (data.image && data.image[0]) {
                body.append('image', data.image[0]);
            }

            const result = await createProgram(body);
            if (result.status === "success") {
                toast.success(result.message);
                get().handleGetPrograms(1);
                get().closeModal();
            } else {
                toast.error(result.message);
            }
            return result;
        } catch {
            toast.error('حدث خطأ أثناء الإضافة');
            return { status: 'error' as const, message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateProgram: async (id: number, data: AdminProgramFormData) => {
        try {
            const body = new FormData();
            body.append('name_ar', data.name_ar);
            body.append('name_en', data.name_en);
            body.append('description_ar', data.description_ar);
            body.append('description_en', data.description_en);
            body.append('importance_ar', data.importance_ar || '');
            body.append('importance_en', data.importance_en || '');
            body.append('over_goal_ar', data.over_goal_ar || '');
            body.append('over_goal_en', data.over_goal_en || '');

            const jsonFields = [
                'sub_goals_ar', 'sub_goals_en',
                'expected_results_ar', 'expected_results_en',
                'implementation_methodology_ar', 'implementation_methodology_en'
            ];

            jsonFields.forEach(field => {
                const values = data[field as keyof AdminProgramFormData];
                if (Array.isArray(values)) {
                    values.forEach((val, index) => body.append(`${field}[${index}]`, val as string));
                }
            });

            const appendTargetGroup = (field: 'target_group_ar' | 'target_group_en') => {
                if (data[field]) {
                    data[field]?.forEach((item, index) => {
                        body.append(`${field}[${index}][category]`, item.category);
                        body.append(`${field}[${index}][description]`, item.description);
                    });
                }
            };
            appendTargetGroup('target_group_ar');
            appendTargetGroup('target_group_en');

            const appendComponents = (field: 'program_components_ar' | 'program_components_en') => {
                if (data[field]) {
                    data[field]?.forEach((comp, index) => {
                        body.append(`${field}[${index}][title]`, comp.title);
                        comp.items?.forEach((item, i) => body.append(`${field}[${index}][items][${i}]`, item));
                    });
                }
            };
            appendComponents('program_components_ar');
            appendComponents('program_components_en');

            if (data.image && data.image[0]) {
                body.append('image', data.image[0]);
            }

            const result = await updateProgram(id, body);
            if (result.status === "success") {
                toast.success(result.message);
                get().handleGetPrograms(get().meta.current_page);
                get().closeModal();
            } else {
                toast.error(result.message);
            }
            return result;
        } catch {
            toast.error('حدث خطأ أثناء التعديل');
            return { status: 'error' as const, message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeleteProgram: async (id: number) => {
        try {
            const result = await deleteProgram(id);
            if (result.status === "success") {
                toast.success(result.message);
                get().handleGetPrograms(get().meta.current_page);
                get().closeDeleteModal();
            } else {
                toast.error(result.message);
            }
            return result;
        } catch {
            toast.error('حدث خطأ أثناء الحذف');
            return { status: 'error' as const, message: 'حدث خطأ غير متوقع' };
        }
    },

    openAdd: () => set({ isModalOpen: true, editingItem: null, previewUrl: "" }),
    openEdit: (item) => set({ isModalOpen: true, editingItem: item, previewUrl: item.image || "" }),
    closeModal: () => set({ isModalOpen: false, editingItem: null, previewUrl: "" }),
    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),
    setPage: async (page: number) => {
        await get().handleGetPrograms(page);
    },
}));

export default useProgramsAdminStore;

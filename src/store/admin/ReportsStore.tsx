import { create } from 'zustand';
import toast from 'react-hot-toast';
import type { AdminReportFormData, ReportsAdminStore } from '@/types/admin/reports';
import { createReport, deleteReport, getAdminReports, updateReport } from '@/actions/admin/reports';

const useReportsAdminStore = create<ReportsAdminStore>((set, get) => ({
    isModalOpen: false,
    editingItem: null,
    isDeleteModalOpen: false,
    itemToDelete: null,
    meta: {
        current_page: 1,
        last_page: 1,
        per_page: 15,
        total: 0,
        from: 0,
        to: 0,
    },
    reports: [],

    handleGetReports: async (page: number) => {
        const per_page = get().meta.per_page;
        const result = await getAdminReports(page, per_page);
        if (result.status === "success") {
            set({ meta: result.pagination || get().meta, reports: result.data });
        }
        return result;
    },

    handleCreateReport: async (data: AdminReportFormData) => {
        try {
            const body = new FormData();
            body.append('name_ar', data.name_ar);
            body.append('name_en', data.name_en);
            body.append('details_ar', data.details_ar);
            body.append('details_en', data.details_en);

            if (data.file && data.file[0]) {
                body.append('file', data.file[0]);
            }

            const result = await createReport(body);
            if (result.status === "success") {
                toast.success(result.message || "تم رفع التقرير بنجاح");
                get().handleGetReports(1);
                get().closeModal();
            } else {
                toast.error(result.message || "فشل رفع التقرير");
            }
            return result;
        } catch {
            toast.error("حدث خطأ أثناء الرفع");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleUpdateReport: async (id: number, data: AdminReportFormData) => {
        try {
            const body = new FormData();
            body.append('name_ar', data.name_ar);
            body.append('name_en', data.name_en);
            body.append('details_ar', data.details_ar);
            body.append('details_en', data.details_en);

            if (data.file && data.file[0]) {
                body.append('file', data.file[0]);
            }

            const result = await updateReport(id, body);
            if (result.status === "success") {
                toast.success(result.message || "تم تحديث التقرير بنجاح");
                get().handleGetReports(get().meta.current_page);
                get().closeModal();
            } else {
                toast.error(result.message || "فشل تحديث التقرير");
            }
            return result;
        } catch {
            toast.error("حدث خطأ أثناء التحديث");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    handleDeleteReport: async (id: number) => {
        try {
            const result = await deleteReport(id);
            if (result.status === "success") {
                toast.success(result.message || "تم حذف التقرير بنجاح");
                get().handleGetReports(get().meta.current_page);
                get().closeDeleteModal();
            } else {
                toast.error(result.message || "فشل حذف التقرير");
            }
            return result;
        } catch {
            toast.error("حدث خطأ أثناء الحذف");
            return { status: 'error', message: 'حدث خطأ غير متوقع' };
        }
    },

    openAdd: () => set({ isModalOpen: true, editingItem: null }),
    openEdit: (item) => set({ isModalOpen: true, editingItem: item }),
    closeModal: () => set({ isModalOpen: false, editingItem: null }),
    openDeleteModal: (item) => set({ isDeleteModalOpen: true, itemToDelete: item }),
    closeDeleteModal: () => set({ isDeleteModalOpen: false, itemToDelete: null }),
    setPage: async (page: number) => {
        await get().handleGetReports(page);
    },
}));

export default useReportsAdminStore;

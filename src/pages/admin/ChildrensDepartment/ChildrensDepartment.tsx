import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useChildrensDepartmentStore from '@/store/admin/ChildrensDepartmentStore';
import type { ChildrensDepartment, ChildrensDepartmentFormData } from '@/types/admin/childrens-department';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss'; // Reusing styles from partners for consistency

export default function ChildrensDepartmentPage() {
    const store = useChildrensDepartmentStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-childrens-department', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({
        mutationFn: (data: ChildrensDepartmentFormData) => store.handleCreateItem(data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-childrens-department'] })
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: ChildrensDepartmentFormData }) => store.handleUpdateItem(id, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-childrens-department'] })
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => store.handleDeleteItem(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-childrens-department'] })
    });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ChildrensDepartmentFormData>();

    const onSubmit = async (data: ChildrensDepartmentFormData) => {
        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const [filterFamilyName, setFilterFamilyName] = useState('');
    const [filterAge, setFilterAge] = useState('');

    const filteredItems = store.items.filter((item) => {
        const familyMatch = item.familyName?.toLowerCase().includes(filterFamilyName.toLowerCase());
        const ageMatch = filterAge ? String(item.childrenAge).includes(filterAge) : true;
        return familyMatch && ageMatch;
    });

    const columns = [
        { header: 'اسم الطفل', accessor: (i: ChildrensDepartment) => i.childrenName },
        { header: 'رقم هوية الطفل', accessor: (i: ChildrensDepartment) => i.childrenId },
        { header: 'اسم العائلة', accessor: (i: ChildrensDepartment) => i.familyName },
        { header: 'اسم الأب', accessor: (i: ChildrensDepartment) => i.fatherName },
        { header: 'عمر الطفل', accessor: (i: ChildrensDepartment) => i.childrenAge },
        { header: 'تاريخ الميلاد', accessor: (i: ChildrensDepartment) => i.dateOfBirth || '—' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>قسم الأطفال</h2>
                    <p>إدارة سجلات قسم الأطفال</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            dateOfBirth: new Date().toISOString().split('T')[0],
                        });
                        store.openAdd();
                    }}>
                        <MdAdd /> إضافة سجل
                    </button>
                </div>
            </div>

            <div className={styles.filterSection}>
                <div className={styles.filterGroup}>
                    <label>اسم العائلة</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="بحث باسم العائلة..."
                        value={filterFamilyName}
                        onChange={(e) => setFilterFamilyName(e.target.value)}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>عمر الطفل</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="بحث بالعمر..."
                        value={filterAge}
                        onChange={(e) => setFilterAge(e.target.value)}
                    />
                </div>
                <div className={styles.filterActions}>
                    <button className={styles.btnReset} onClick={() => { setFilterFamilyName(''); setFilterAge(''); }}>
                        تفريغ الفلاتر
                    </button>
                </div>
            </div>

            <AdminTable
                columns={columns}
                data={filteredItems}
                onView={(i) => {
                    setIsViewMode(true);
                    store.openEdit(i);
                }}
                onEdit={(i) => {
                    setIsViewMode(false);
                    reset({
                        childrenName: i.childrenName,
                        childrenId: i.childrenId,
                        familyName: i.familyName,
                        fatherName: i.fatherName,
                        fatherId: i.fatherId,
                        motherName: i.motherName,
                        motherId: i.motherId,
                        childrenAge: i.childrenAge,
                        dateOfBirth: i.dateOfBirth?.split('T')[0] || '',
                        address: i.address,
                        phone: i.phone,
                        needs: i.needs,
                        typeOfDisability: i.typeOfDisability,
                    });
                    store.openEdit(i);
                }}
                onDelete={store.openDeleteModal}
                isLoading={isLoading}
            />
            <Pagination meta={store.meta} onPageChange={store.setPage} />

            <AdminModal isOpen={store.isModalOpen} onClose={store.closeModal} title={isViewMode ? 'تفاصيل السجل' : (store.editingItem ? 'تعديل السجل' : 'إضافة سجل جديد')} size="lg">
                {isViewMode && store.editingItem ? (
                    <div className="admin-info-grid">
                        <p><strong>اسم الطفل:</strong> <span>{store.editingItem.childrenName}</span></p>
                        <p><strong>رقم الهوية:</strong> <span>{store.editingItem.childrenId}</span></p>
                        <p><strong>اسم العائلة:</strong> <span>{store.editingItem.familyName}</span></p>
                        <p><strong>اسم الأب:</strong> <span>{store.editingItem.fatherName}</span></p>
                        <p><strong>رقم هوية الأب:</strong> <span>{store.editingItem.fatherId}</span></p>
                        <p><strong>اسم الأم:</strong> <span>{store.editingItem.motherName}</span></p>
                        <p><strong>رقم هوية الأم:</strong> <span>{store.editingItem.motherId}</span></p>
                        <p><strong>عمر الطفل:</strong> <span>{store.editingItem.childrenAge}</span></p>
                        <p><strong>تاريخ الميلاد:</strong> <span>{store.editingItem.dateOfBirth ? new Date(store.editingItem.dateOfBirth).toLocaleDateString() : '—'}</span></p>
                        <p><strong>العنوان:</strong> <span>{store.editingItem.address}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone}</span></p>
                        <p><strong>الاحتياجات:</strong> <span>{store.editingItem.needs}</span></p>
                        <p><strong>نوع الإعاقة ان وجد:</strong> <span>{store.editingItem.typeOfDisability}</span></p>
                        <div style={{ gridColumn: '1 / -1', marginTop: '15px', textAlign: 'left' }}>
                            <button className={styles.btnCancel} onClick={store.closeModal}>إغلاق</button>
                        </div>
                    </div>
                ) : (
                    <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                        <FormField label="اسم الطفل *"><input className={styles.input} {...register('childrenName')} required /></FormField>
                        <FormField label="رقم هوية الطفل *"><input className={styles.input} {...register('childrenId')} required /></FormField>
                        <FormField label="اسم العائلة *"><input className={styles.input} {...register('familyName')} required /></FormField>
                        <FormField label="اسم الأب *"><input className={styles.input} {...register('fatherName')} required /></FormField>
                        <FormField label="رقم هوية الأب *"><input className={styles.input} {...register('fatherId')} required /></FormField>
                        <FormField label="اسم الأم *"><input className={styles.input} {...register('motherName')} required /></FormField>
                        <FormField label="رقم هوية الأم *"><input className={styles.input} {...register('motherId')} required /></FormField>
                        <FormField label="عمر الطفل"><input className={styles.input} {...register('childrenAge')} /></FormField>
                        <FormField label="تاريخ الميلاد"><input type="date" className={styles.input} {...register('dateOfBirth')} /></FormField>
                        <FormField label="العنوان *"><input className={styles.input} {...register('address')} required /></FormField>
                        <FormField label="رقم الهاتف *"><input className={styles.input} {...register('phone')} required /></FormField>
                        <FormField label="الاحتياجات"><input className={styles.input} {...register('needs')} /></FormField>
                        <FormField label="نوع الإعاقة (ان وجد)"><input className={styles.input} {...register('typeOfDisability')} /></FormField>
                        <div className={styles.formActions}>
                            <button type="button" className={styles.btnCancel} onClick={store.closeModal}>إلغاء</button>
                            <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                                {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : store.editingItem ? 'تحديث' : 'إضافة'}
                            </button>
                        </div>
                    </form>
                )}
            </AdminModal>
            <DeleteModal isOpen={store.isDeleteModalOpen} onClose={store.closeDeleteModal} onConfirm={() => store.itemToDelete && deleteMutation.mutateAsync(store.itemToDelete.id)} itemName="هذا السجل" isLoading={deleteMutation.isPending} />
        </div>
    );
}

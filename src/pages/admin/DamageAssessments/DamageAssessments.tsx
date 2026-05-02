import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { MdAdd, MdRefresh } from 'react-icons/md';
import { RiFileExcel2Line } from 'react-icons/ri';
import useDamageAssessmentsStore from '@/store/admin/DamageAssessmentsStore';
import type { DamageAssessment, DamageAssessmentFormData } from '@/types/admin/damage-assessments';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';
import Pagination from '@/components/common/Pagination';
import styles from '@/sass/admin/pages/partners.module.scss';

export default function DamageAssessmentsPage() {
    const store = useDamageAssessmentsStore();
    const queryClient = useQueryClient();
    const [isViewMode, setIsViewMode] = useState(false);
    const [filters, setFilters] = useState({
        head_of_family_name: '',
        address: '',
        damage_type: '',
    });

    const exportMutation = useMutation({
        mutationFn: () => store.handleExport(),
    });

    const { isLoading } = useQuery({
        queryKey: ['admin-damage-assessments', store.meta?.current_page || 1],
        queryFn: () => store.handleGetItems(store.meta?.current_page || 1),
    });

    const createMutation = useMutation({ mutationFn: (data: DamageAssessmentFormData) => store.handleCreateItem(data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-damage-assessments'] }) });
    const updateMutation = useMutation({ mutationFn: ({ id, data }: { id: number; data: DamageAssessmentFormData }) => store.handleUpdateItem(id, data), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-damage-assessments'] }) });
    const deleteMutation = useMutation({ mutationFn: (id: number) => store.handleDeleteItem(id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-damage-assessments'] }) });

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<DamageAssessmentFormData>();
    const onSubmit = async (data: DamageAssessmentFormData) => {
        const res = store.editingItem 
            ? await updateMutation.mutateAsync({ id: store.editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const columns = [
        { header: 'رب الأسرة', accessor: (i: DamageAssessment) => i.head_of_family_name },
        { header: 'العنوان', accessor: (i: DamageAssessment) => i.address || '—' },
        { header: 'نوع الضرر', accessor: (i: DamageAssessment) => i.damage_type || '—' },
        { header: 'عدد المتضررين', accessor: (i: DamageAssessment) => i.affected_count ?? '—' },
    ];

    const filteredItems = store.items.filter(item => {
        const matchesHead = !filters.head_of_family_name || item.head_of_family_name.toLowerCase().includes(filters.head_of_family_name.toLowerCase());
        const matchesAddress = !filters.address || item.address?.toLowerCase().includes(filters.address.toLowerCase());
        const matchesType = !filters.damage_type || item.damage_type === filters.damage_type;

        return matchesHead && matchesAddress && matchesType;
    });

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}><h2>تقييم الأضرار</h2><p>إدارة تقارير الأضرار والخسائر الموثقة</p></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className={styles.btnExcel} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
                        <RiFileExcel2Line /> {exportMutation.isPending ? 'جارٍ التنزيل...' : 'تنزيل Excel'}
                    </button>
                    <button className={styles.btnAdd} onClick={() => {
                        setIsViewMode(false);
                        reset({
                            affected_count: 0,
                        });
                        store.openAdd();
                    }}><MdAdd /> إضافة سجل</button>
                </div>
            </div>

            <div className={styles.filterSection}>
                <div className={styles.filterGroup}>
                    <label>رب الأسرة</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="اسم رب الأسرة..."
                        value={filters.head_of_family_name}
                        onChange={(e) => setFilters({ ...filters, head_of_family_name: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>العنوان</label>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="بحث بالعنوان..."
                        value={filters.address}
                        onChange={(e) => setFilters({ ...filters, address: e.target.value })}
                    />
                </div>
                <div className={styles.filterGroup}>
                    <label>نوع الضرر</label>
                    <select
                        className={styles.input}
                        value={filters.damage_type}
                        onChange={(e) => setFilters({ ...filters, damage_type: e.target.value })}
                    >
                        <option value="">الكل</option>
                        <option value="مصنع">مصنع</option>
                        <option value="منزل">منزل</option>
                        <option value="عقار">عقار</option>
                        <option value="أراضي زراعية">أراضي زراعية</option>
                        <option value="محل تجاري">محل تجاري</option>
                        <option value="مزارع حيوانية">مزارع حيوانية</option>
                    </select>
                </div>
                <div className={styles.filterActions}>
                    <button
                        className={styles.btnReset}
                        onClick={() => setFilters({
                            head_of_family_name: '',
                            address: '',
                            damage_type: '',
                        })}
                        title="مسح الفلاتر"
                    >
                        <MdRefresh /> مسح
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
                        head_of_family_name: i.head_of_family_name,
                        address: i.address || '',
                        phone: i.phone || '',
                        damage_type: i.damage_type || '',
                        damage_details: i.damage_details || '',
                        affected_count: i.affected_count || 0,
                    });
                    store.openEdit(i);
                }}
                onDelete={store.openDeleteModal}
                isLoading={isLoading}
            />
            <Pagination meta={store.meta} onPageChange={store.setPage} />
            <AdminModal isOpen={store.isModalOpen} onClose={store.closeModal} title={isViewMode ? 'تفاصيل السجل' : (store.editingItem ? 'تعديل السجل' : 'إضافة سجل جديد')} size="md">
                {isViewMode && store.editingItem ? (
                    <div className="admin-info-grid">
                        <p><strong>اسم رب الأسرة:</strong> <span>{store.editingItem.head_of_family_name}</span></p>
                        <p><strong>العنوان:</strong> <span>{store.editingItem.address || '—'}</span></p>
                        <p><strong>رقم الهاتف:</strong> <span>{store.editingItem.phone || '—'}</span></p>
                        <p><strong>نوع الضرر:</strong> <span>{store.editingItem.damage_type || '—'}</span></p>
                        <p style={{ gridColumn: '1 / -1' }}><strong>تفاصيل الضرر:</strong> <span>{store.editingItem.damage_details || '—'}</span></p>
                        <p><strong>عدد المتضررين:</strong> <span>{store.editingItem.affected_count ?? '—'}</span></p>
                        {store.editingItem.damage_images && (
                            <div className="admin-view-image-preview">
                                <strong>صور الأضرار:</strong>
                                {Array.isArray(store.editingItem.damage_images) ? store.editingItem.damage_images.map((img: string, i: number) => (
                                    <img key={i} src={img} alt={`ضرر ${i}`} />
                                )) : <img src={store.editingItem.damage_images as unknown as string} alt="صور الأضرار" />}
                            </div>
                        )}
                        {store.editingItem.civil_defense_report && (
                            <div className="admin-view-image-preview">
                                <strong>تقرير الدفاع المدني:</strong>
                                <img src={store.editingItem.civil_defense_report} alt="تقرير الدفاع المدني" />
                            </div>
                        )}
                        <div style={{ gridColumn: '1 / -1', marginTop: '15px', textAlign: 'left' }}>
                            <button className={styles.btnCancel} onClick={store.closeModal}>إغلاق</button>
                        </div>
                    </div>
                ) : (
                    <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                        <FormField label="اسم رب الأسرة *"><input className={styles.input} {...register('head_of_family_name')} required /></FormField>
                        <FormField label="العنوان *"><input className={styles.input} {...register('address')} required /></FormField>
                        <FormField label="رقم الهاتف *"><input className={styles.input} {...register('phone')} required /></FormField>
                        <FormField label="نوع الضرر">
                            <select className={styles.input} {...register('damage_type')}>
                                <option value="">اختر</option>
                                <option value="مصنع">مصنع</option>
                                <option value="منزل">منزل</option>
                                <option value="عقار">عقار</option>
                                <option value="أراضي زراعية">أراضي زراعية</option>
                                <option value="محل تجاري">محل تجاري</option>
                                <option value="مزارع حيوانية">مزارع حيوانية</option>
                            </select>
                        </FormField>
                        <FormField label="تفاصيل الضرر"><textarea className={styles.input} {...register('damage_details')} rows={3} /></FormField>
                        <FormField label="عدد المتضررين"><input type="number" className={styles.input} {...register('affected_count', { valueAsNumber: true })} /></FormField>
                        <FormField label="صور الأضرار"><input type="file" accept="image/*" multiple {...register('damage_images')} /></FormField>
                        <FormField label="تقرير الدفاع المدني"><input type="file" accept="image/*" {...register('civil_defense_report')} /></FormField>
                        <div className={styles.formActions}>
                            <button type="button" className={styles.btnCancel} onClick={store.closeModal}>إلغاء</button>
                            <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>{isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : store.editingItem ? 'تحديث' : 'إضافة'}</button>
                        </div>
                    </form>
                )}
            </AdminModal>
            <DeleteModal isOpen={store.isDeleteModalOpen} onClose={store.closeDeleteModal} onConfirm={() => store.itemToDelete && deleteMutation.mutateAsync(store.itemToDelete.id)} itemName="هذا السجل" isLoading={deleteMutation.isPending} />
        </div>
    );
}

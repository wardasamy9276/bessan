import { useEffect } from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { MdAdd, MdClose, MdDelete } from 'react-icons/md';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useProgramsAdminStore from '@/store/admin/ProgramsStore';
import type { AdminProgram, AdminProgramFormData } from '@/types/admin/programs';
import Pagination from '@/components/common/Pagination';
import DeleteModal from '@/components/admin/DeleteModal';
import { formatDate } from '@/utils/dateUtils';
import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import FormField from '@/components/admin/FormField';
import QuillEditor from '@/components/admin/QuillEditor';
import styles from '@/sass/admin/pages/programs.module.scss';

// ── Helper Components for Dynamic Fields ──────────────────────────
interface DynamicListProps {
    title: string;
    fields: any[];
    append: (val: any) => void;
    remove: (index: number) => void;
    register: any;
    name: string;
    placeholder: string;
}

interface DynamicTargetGroupProps {
    title: string;
    fields: any[];
    append: (val: any) => void;
    remove: (index: number) => void;
    register: any;
    name: string;
}

interface DynamicProgramComponentsProps {
    title: string;
    fields: any[];
    append: (val: any) => void;
    remove: (index: number) => void;
    register: any;
    control: any;
    name: string;
}

const DynamicList = ({ title, fields, append, remove, register, name, placeholder }: DynamicListProps) => (
    <div className={styles.dynamicList}>
        <div className={styles.listHeader}>
            <h4>{title}</h4>
            <button type="button" onClick={() => append("")} className={styles.btnSmallAdd}><MdAdd /> إضافة</button>
        </div>
        {fields.map((field, index) => (
            <div key={field.id} className={styles.listItem}>
                <input {...register(`${name}.${index}`)} placeholder={placeholder} />
                <button type="button" onClick={() => remove(index)} className={styles.btnDelete}><MdDelete /></button>
            </div>
        ))}
    </div>
);

const DynamicTargetGroup = ({ title, fields, append, remove, register, name }: DynamicTargetGroupProps) => (
    <div className={styles.dynamicList}>
        <div className={styles.listHeader}>
            <h4>{title}</h4>
            <button type="button" onClick={() => append({ category: '', description: '' })} className={styles.btnSmallAdd}><MdAdd /> إضافة</button>
        </div>
        {fields.map((field: any, index: number) => (
            <div key={field.id} className={styles.gridItem}>
                <input {...register(`${name}.${index}.category`)} placeholder="الفئة / Category" />
                <textarea {...register(`${name}.${index}.description`)} placeholder="الوصف / Description" />
                <button type="button" onClick={() => remove(index)} className={styles.btnDelete}><MdDelete /></button>
            </div>
        ))}
    </div>
);

const DynamicProgramComponents = ({ title, fields, append, remove, register, control, name }: DynamicProgramComponentsProps) => (
    <div className={styles.dynamicList}>
        <div className={styles.listHeader}>
            <h4>{title}</h4>
            <button type="button" onClick={() => append({ title: '', items: [] })} className={styles.btnSmallAdd}><MdAdd /> إضافة مكون</button>
        </div>
        {fields.map((field: any, index: number) => (
            <div key={field.id} className={styles.complexItem}>
                <div className={styles.complexHeader}>
                    <input {...register(`${name}.${index}.title`)} placeholder="عنوان المكون / Component Title" />
                    <button type="button" onClick={() => remove(index)} className={styles.btnDelete}><MdDelete /></button>
                </div>
                <div className={styles.subList}>
                    <NestedItems control={control} name={`${name}.${index}.items`} register={register} />
                </div>
            </div>
        ))}
    </div>
);

const NestedItems = ({ control, name, register }: { control: any; name: string; register: any }) => {
    const { fields, append, remove } = useFieldArray({ control, name });
    return (
        <div className={styles.nestedItems}>
            {fields.map((field, index) => (
                <div key={field.id} className={styles.nestedItem}>
                    <input {...register(`${name}.${index}`)} placeholder="عنصر / Item" />
                    <button type="button" onClick={() => remove(index)} className={styles.btnDelete}><MdDelete /></button>
                </div>
            ))}
            <button type="button" onClick={() => append("")} className={styles.btnNestedAdd}><MdAdd /> إضافة عنصر</button>
        </div>
    );
};

export default function Programs() {
    const {
        handleCreateProgram,
        handleUpdateProgram,
        handleDeleteProgram,
        handleGetPrograms,
        programs,
        meta,
        setPage,
        previewUrl,
        setPreviewUrl,
        isDeleteModalOpen,
        itemToDelete,
        openDeleteModal,
        closeDeleteModal
    } = useProgramsAdminStore();
    const queryClient = useQueryClient();
    const { isModalOpen, editingItem, openAdd, openEdit, closeModal } = useProgramsAdminStore();
 
    // ── Fetching Data ──────────────────────────────────────────
    const { isLoading } = useQuery({
        queryKey: ['admin-programs', meta.current_page],
        queryFn: () => handleGetPrograms(meta.current_page),
    });

    // ── Mutations ──────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (data: AdminProgramFormData) => handleCreateProgram(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-programs'] });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: AdminProgramFormData }) => handleUpdateProgram(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-programs'] });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteProgram(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-programs'] });
        },
    });

    // ── Form Handling ──────────────────────────────────────────
    const {
        register,
        handleSubmit,
        reset,
        watch,
        control,
        formState: { errors, isSubmitting },
    } = useForm<AdminProgramFormData>({
        defaultValues: {
            sub_goals_ar: [],
            sub_goals_en: [],
            target_group_ar: [],
            target_group_en: [],
            program_components_ar: [],
            program_components_en: [],
            expected_results_ar: [],
            expected_results_en: [],
            implementation_methodology_ar: [],
            implementation_methodology_en: [],
            importance_ar: '',
            importance_en: '',
        }
    });

    // ── Field Arrays ───────────────────────────────────────────
    const subGoalsAr = useFieldArray({ control, name: 'sub_goals_ar' as any });
    const subGoalsEn = useFieldArray({ control, name: 'sub_goals_en' as any });
    const targetGroupAr = useFieldArray({ control, name: 'target_group_ar' as any });
    const targetGroupEn = useFieldArray({ control, name: 'target_group_en' as any });
    const componentsAr = useFieldArray({ control, name: 'program_components_ar' as any });
    const componentsEn = useFieldArray({ control, name: 'program_components_en' as any });
    const resultsAr = useFieldArray({ control, name: 'expected_results_ar' as any });
    const resultsEn = useFieldArray({ control, name: 'expected_results_en' as any });
    const methodologyAr = useFieldArray({ control, name: 'implementation_methodology_ar' as any });
    const methodologyEn = useFieldArray({ control, name: 'implementation_methodology_en' as any });

    // Live image preview
    const imageFiles = watch('image');
    useEffect(() => {
        if (imageFiles && imageFiles[0]) {
            const url = URL.createObjectURL(imageFiles[0]);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        }
    }, [imageFiles, setPreviewUrl]);

    const handleOpenAdd = () => {
        reset({
            name_ar: '',
            name_en: '',
            description_ar: '',
            description_en: '',
            sub_goals_ar: [],
            sub_goals_en: [],
            target_group_ar: [],
            target_group_en: [],
            program_components_ar: [],
            program_components_en: [],
            expected_results_ar: [],
            expected_results_en: [],
            implementation_methodology_ar: [],
            implementation_methodology_en: [],
            importance_ar: '',
            importance_en: '',
            over_goal_ar: '',
            over_goal_en: '',
        });
        openAdd();
    };

    const handleOpenEdit = (item: AdminProgram) => {
        reset({
            name_ar: item.name_ar,
            name_en: item.name_en,
            description_ar: item.description_ar,
            description_en: item.description_en,
            sub_goals_ar: item.sub_goals_ar || [],
            sub_goals_en: item.sub_goals_en || [],
            target_group_ar: item.target_group_ar || [],
            target_group_en: item.target_group_en || [],
            program_components_ar: item.program_components_ar || [],
            program_components_en: item.program_components_en || [],
            expected_results_ar: item.expected_results_ar || [],
            expected_results_en: item.expected_results_en || [],
            implementation_methodology_ar: item.implementation_methodology_ar || [],
            implementation_methodology_en: item.implementation_methodology_en || [],
            importance_ar: item.importance_ar || '',
            importance_en: item.importance_en || '',
            over_goal_ar: item.over_goal_ar || '',
            over_goal_en: item.over_goal_en || '',
        });
        openEdit(item);
    };

    const onSubmit = async (data: AdminProgramFormData) => {
        const res = editingItem 
            ? await updateMutation.mutateAsync({ id: editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const handleDelete = async (item: AdminProgram) => {
        openDeleteModal(item);
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    const columns = [
        {
            header: 'الصورة',
            accessor: (item: AdminProgram) => (
                <img
                    src={item.image || 'https://placehold.co/42x42/1A1D27/6C63FF?text=B'}
                    alt={item.name_ar}
                    className={styles.imgTable}
                />
            ),
            width: '80px',
        },
        {
            header: 'الاسم',
            accessor: 'name_ar' as keyof AdminProgram
        },
        {
            header: 'الوصف',
            accessor: (item: AdminProgram) => (
                <div style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.description_ar?.replace(/<[^>]*>/g, '')}
                </div>
            )
        },
        {
            header: 'تاريخ الإنشاء',
            accessor: (item: AdminProgram) => (
                <span className={styles.date}>{formatDate(item.created_at)}</span>
            ),
        }
    ];

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة البرامج</h2>
                    <p>إنشاء وتحديث وإدارة برامج المؤسسة </p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}>
                    <MdAdd />
                    إضافة برنامج
                </button>
            </div>

            {/* Table */}
            <AdminTable
                columns={columns}
                data={programs || []}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
                isLoading={isLoading}
            />

            {/* Pagination */}
            <Pagination meta={meta} onPageChange={setPage} />
            {/* Modal */}
            <AdminModal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingItem ? 'تعديل برنامج' : 'إضافة برنامج جديد'}
                size="lg"
            >
                <form className={styles.formGrid} onSubmit={handleSubmit(onSubmit)}>
                    <FormField label="الاسم بالعربية" error={errors.name_ar} required>
                        <input
                            {...register('name_ar', { required: 'هذا الحقل مطلوب' })}
                            placeholder="اسم البرنامج بالعربي"
                        />
                    </FormField>

                    <FormField label="Name in English" error={errors.name_en} required>
                        <input
                            {...register('name_en', { required: 'This field is required' })}
                            placeholder="اكتب الاسم بالانجلش"
                        />
                    </FormField>

                    <FormField label="الوصف بالعربية" error={errors.description_ar} required fullWidth>
                        <Controller
                            name="description_ar"
                            control={control}
                            rules={{ required: 'هذا الحقل مطلوب' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="وصف البرنامج بالعربي"
                                    dir="rtl"
                                />
                            )}
                        />
                    </FormField>

                    <FormField label="Description in English" error={errors.description_en} required fullWidth>
                        <Controller
                            name="description_en"
                            control={control}
                            rules={{ required: 'This field is required' }}
                            render={({ field }) => (
                                <QuillEditor
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="Enter description in English"
                                    dir="ltr"
                                />
                            )}
                        />
                    </FormField>

                    <div className={`${styles.fullWidth} ${styles.sectionDivider}`}>
                        <h3>التفاصيل الإضافية (بالعربية)</h3>
                    </div>

                    <FormField label="الأهمية (بالعربية)" fullWidth>
                        <textarea {...register('importance_ar')} placeholder="أهمية البرنامج بالعربي" rows={3} />
                    </FormField>

                    <FormField label="الهدف العام (بالعربية)" fullWidth>
                        <textarea {...register('over_goal_ar')} placeholder="الهدف العام بالعربي" rows={3} />
                    </FormField>

                    <div className={styles.fullWidth}>
                        <DynamicList
                            title="الأهداف الفرعية"
                            fields={subGoalsAr.fields}
                            append={subGoalsAr.append}
                            remove={subGoalsAr.remove}
                            register={register}
                            name="sub_goals_ar"
                            placeholder="أدخل هدف فرعي"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicTargetGroup
                            title="الفئات المستهدفة"
                            fields={targetGroupAr.fields}
                            append={targetGroupAr.append}
                            remove={targetGroupAr.remove}
                            register={register}
                            name="target_group_ar"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicProgramComponents
                            title="مكونات البرنامج"
                            fields={componentsAr.fields}
                            append={componentsAr.append}
                            remove={componentsAr.remove}
                            register={register}
                            control={control}
                            name="program_components_ar"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicList
                            title="النتائج المتوقعة"
                            fields={resultsAr.fields}
                            append={resultsAr.append}
                            remove={resultsAr.remove}
                            register={register}
                            name="expected_results_ar"
                            placeholder="أدخل نتيجة متوقعة"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicList
                            title="منهجية التنفيذ"
                            fields={methodologyAr.fields}
                            append={methodologyAr.append}
                            remove={methodologyAr.remove}
                            register={register}
                            name="implementation_methodology_ar"
                            placeholder="أدخل منهجية تنفيذ"
                        />
                    </div>

                    <div className={`${styles.fullWidth} ${styles.sectionDivider}`}>
                        <h3>Additional Details (English)</h3>
                    </div>

                    <FormField label="Importance (English)" fullWidth>
                        <textarea {...register('importance_en')} placeholder="Importance in English" rows={3} />
                    </FormField>

                    <FormField label="Overall Goal (English)" fullWidth>
                        <textarea {...register('over_goal_en')} placeholder="Overall Goal in English" rows={3} />
                    </FormField>

                    <div className={styles.fullWidth}>
                        <DynamicList
                            title="Sub Goals"
                            fields={subGoalsEn.fields}
                            append={subGoalsEn.append}
                            remove={subGoalsEn.remove}
                            register={register}
                            name="sub_goals_en"
                            placeholder="Enter sub goal"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicTargetGroup
                            title="Target Groups"
                            fields={targetGroupEn.fields}
                            append={targetGroupEn.append}
                            remove={targetGroupEn.remove}
                            register={register}
                            name="target_group_en"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicProgramComponents
                            title="Program Components"
                            fields={componentsEn.fields}
                            append={componentsEn.append}
                            remove={componentsEn.remove}
                            register={register}
                            control={control}
                            name="program_components_en"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicList
                            title="Expected Results"
                            fields={resultsEn.fields}
                            append={resultsEn.append}
                            remove={resultsEn.remove}
                            register={register}
                            name="expected_results_en"
                            placeholder="Enter expected result"
                        />
                    </div>

                    <div className={styles.fullWidth}>
                        <DynamicList
                            title="Implementation Methodology"
                            fields={methodologyEn.fields}
                            append={methodologyEn.append}
                            remove={methodologyEn.remove}
                            register={register}
                            name="implementation_methodology_en"
                            placeholder="Enter methodology"
                        />
                    </div>

                    {/* Image Upload */}
                    <div className={`${styles.fullWidth}`}>
                        <FormField label="صورة البرنامج" hint="jpeg OR png OR jpg OR gif OR webp — الحد الأقصى 2MB">
                            <label className={styles.uploadZone}>
                                {previewUrl ? (
                                    <div className={styles.imagePreview}>
                                        <img src={previewUrl} alt="preview" />
                                        <button
                                            type="button"
                                            className={styles.removeImg}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setPreviewUrl('');
                                                reset({ ...watch(), image: undefined as unknown as FileList });
                                            }}
                                        >
                                            <MdClose />
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <MdAdd size={28} />
                                        <p>اضغط لاختيار صورة أو اسحب وأفلت</p>
                                    </>
                                )}
                                <input type="file" accept="image/jpeg,image/png,image/webp" {...register('image')} />
                            </label>
                        </FormField>
                    </div>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : editingItem ? 'تحديث البرنامج' : 'حفظ البرنامج'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            {/* Delete Modal */}
            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName={itemToDelete?.name_ar}
                isLoading={deleteMutation.isPending}
            />
        </div>
    );
};
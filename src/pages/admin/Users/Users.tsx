import React from 'react';
import useUsersStore from '@/store/admin/UsersStore';
import { MdAdd, MdPerson } from 'react-icons/md';
import styles from '@/sass/admin/pages/users.module.scss';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { User, UserFormData } from '@/types/admin/users';
import { useForm } from 'react-hook-form';

import AdminTable from '@/components/admin/AdminTable';
import AdminModal from '@/components/admin/AdminModal';
import DeleteModal from '@/components/admin/DeleteModal';
import FormField from '@/components/admin/FormField';

const Users: React.FC = () => {
    const queryClient = useQueryClient();
    const {
        handleGetUsers,
        handleCreateUser,
        handleUpdateUser,
        handleDeleteUser,
        isModalOpen,
        editingItem,
        isDeleteModalOpen,
        itemToDelete,
        openAdd,
        openEdit,
        closeModal,
        openDeleteModal,
        closeDeleteModal
    } = useUsersStore();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<UserFormData>();

    const { data: users = [], isLoading } = useQuery<User[]>({
        queryKey: ['users'],
        queryFn: () => handleGetUsers(),
    });

    const createMutation = useMutation({
        mutationFn: (data: UserFormData) => handleCreateUser(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number, data: UserFormData }) => handleUpdateUser(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => handleDeleteUser(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        }
    });

    const handleOpenAdd = () => {
        reset({
            name: '',
            email: '',
            role: 'social-media',
            password: ''
        });
        openAdd();
    };

    const handleOpenEdit = (item: User) => {
        reset({
            name: item.name,
            email: item.email,
            role: item.roles?.[0]?.name || 'social-media',
            password: ''
        });
        openEdit(item);
    };

    const onSubmit = async (data: UserFormData) => {
        const res = editingItem
            ? await updateMutation.mutateAsync({ id: editingItem.id, data })
            : await createMutation.mutateAsync(data);
        if (res?.status === 'success') reset();
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            await deleteMutation.mutateAsync(itemToDelete.id);
        }
    };

    const columns = [
        {
            header: 'الاسم',
            accessor: (item: User) => (
                <div className={styles.userInfo}>
                    <MdPerson className={styles.userIcon} />
                    {item.name}
                </div>
            )
        },
        { header: 'البريد الإلكتروني', accessor: 'email' as keyof User },
        {
            header: 'الدور',
            accessor: (item: User) => {
                const roleName = item.roles?.[0]?.name;
                return (
                    <span className={`${styles.roleBadge} ${styles[roleName || '']}`}>
                        {roleName === 'super-admin' ? 'مدير نظام' :
                            roleName === 'data-entry' ? 'مدخل بيانات' : 'مدير محتوى'}
                    </span>
                );
            }
        },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.pageTitle}>
                    <h2>إدارة المستخدمين</h2>
                    <p>إدارة وتعديل صلاحيات مدراء النظام ومدخلي البيانات</p>
                </div>
                <button className={styles.btnAdd} onClick={handleOpenAdd}>
                    <MdAdd /> إضافة مستخدم جديد
                </button>
            </div>

            <AdminTable
                columns={columns}
                data={users}
                onEdit={handleOpenEdit}
                onDelete={openDeleteModal}
                isLoading={isLoading}
            />

            <AdminModal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingItem ? 'تعديل مستخدم' : 'إضافة مستخدم جديد'}
            >
                <form onSubmit={handleSubmit(onSubmit)}>
                    <FormField label="الاسم" error={errors.name} required>
                        <input {...register('name', { required: 'الاسم مطلوب' })} placeholder="أدخل اسم المستخدم" />
                    </FormField>

                    <FormField label="البريد الإلكتروني" error={errors.email} required>
                        <input
                            {...register('email', {
                                required: 'البريد الإلكتروني مطلوب',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'بريد إلكتروني غير صالح'
                                }
                            })}
                            type="email"
                            placeholder="example@beesan.org"
                        />
                    </FormField>

                    <FormField label={`كلمة المرور ${editingItem ? '(اتركه فارغاً إذا لم ترد التغيير)' : ''}`} error={errors.password} required={!editingItem}>
                        <input
                            {...register('password', { required: !editingItem ? 'كلمة المرور مطلوبة' : false })}
                            type="password"
                            placeholder="••••••••"
                        />
                    </FormField>

                    <FormField label="الدور الوظيفي" error={errors.role} required>
                        <select {...register('role', { required: 'الدور مطلوب' })}>
                            <option value="super-admin">مدير نظام (Super Admin)</option>
                            <option value="data-entry">مدخل بيانات (Data Entry)</option>
                            <option value="social-media">مدير محتوى (Social Media)</option>
                        </select>
                    </FormField>

                    <div className={styles.formActions}>
                        <button type="button" className={styles.btnCancel} onClick={closeModal}>إلغاء</button>
                        <button type="submit" className={styles.btnSubmit} disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}>
                            {isSubmitting || createMutation.isPending || updateMutation.isPending ? 'جارٍ الحفظ...' : 'حفظ'}
                        </button>
                    </div>
                </form>
            </AdminModal>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
                itemName={itemToDelete?.name}
                isLoading={deleteMutation.isPending}
            />
        </div>
    );
};

export default Users;

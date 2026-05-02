import React from 'react';
import { MdEdit, MdDelete, MdInfoOutline } from 'react-icons/md';
import styles from '@/sass/components/admin/adminTable.module.scss';

interface Column<T> {
    header: string;
    accessor: keyof T | ((item: T) => React.ReactNode);
    width?: string;
}

interface AdminTableProps<T> {
    columns: Column<T>[];
    data: T[];
    onView?: (item: T) => void;
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
    isLoading?: boolean;
}

function AdminTable<T extends { id: number | string }>({
    columns,
    data,
    onView,
    onEdit,
    onDelete,
    isLoading,
}: AdminTableProps<T>) {
    if (isLoading) {
        return (
            <div className={styles.tableContainer}>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                {columns.map((col, i) => (
                                    <th key={i} className={styles.th} style={{ width: col.width }}>
                                        {col.header}
                                    </th>
                                ))}
                                <th className={styles.th}>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.from({ length: 5 }).map((_, i) => (
                                <tr key={i} className={styles.skeletonRow}>
                                    {columns.map((_, j) => (
                                        <td key={j} className={styles.td}>
                                            <div className={styles.skeleton} />
                                        </td>
                                    ))}
                                    <td className={styles.td}><div className={styles.skeleton} style={{ width: 70 }} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    const safeData = Array.isArray(data) ? data : [];

    if (safeData.length === 0) {
        return (
            <div className={styles.tableContainer}>
                <div className={styles.emptyState}>
                    <MdInfoOutline />
                    <p>لا توجد بيانات لعرضها</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.tableContainer}>
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            {columns.map((col, index) => (
                                <th
                                    key={index}
                                    className={styles.th}
                                    style={{ width: col.width }}
                                >
                                    {col.header}
                                </th>
                            ))}
                            {(onView || onEdit || onDelete) && (
                                <th className={styles.th} style={{ width: '130px' }}>
                                    الإجراءات
                                </th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {safeData.map((item) => (
                            <tr key={item.id} className={styles.tr}>
                                {columns.map((col, index) => (
                                    <td key={index} className={styles.td}>
                                        {typeof col.accessor === 'function'
                                            ? col.accessor(item)
                                            : (item[col.accessor] as React.ReactNode)}
                                    </td>
                                ))}
                                {(onView || onEdit || onDelete) && (
                                    <td className={styles.td}>
                                        <div className={styles.actions}>
                                            {onView && (
                                                <button
                                                    className={`${styles.btnAction} ${styles.view}`}
                                                    onClick={() => onView(item)}
                                                    title="عرض"
                                                    style={{ color: '#3B82F6', background: 'rgba(59, 130, 246, 0.1)' }}
                                                >
                                                    <MdInfoOutline />
                                                </button>
                                            )}
                                            {onEdit && (
                                                <button
                                                    className={`${styles.btnAction} ${styles.edit}`}
                                                    onClick={() => onEdit(item)}
                                                    title="تعديل"
                                                >
                                                    <MdEdit />
                                                </button>
                                            )}
                                            {onDelete && (
                                                <button
                                                    className={`${styles.btnAction} ${styles.delete}`}
                                                    onClick={() => onDelete(item)}
                                                    title="حذف"
                                                >
                                                    <MdDelete />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminTable;

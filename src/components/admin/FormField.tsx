import React from 'react';
import type { FieldError } from 'react-hook-form';
import styles from '@/sass/components/admin/formField.module.scss';

interface FormFieldProps {
    label: string;
    error?: FieldError;
    required?: boolean;
    hint?: string;
    children: React.ReactNode;
    fullWidth?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({
    label,
    error,
    required,
    hint,
    children,
    fullWidth,
}) => {
    return (
        <div className={`${styles.field} ${fullWidth ? styles.fullWidth : ''}`}>
            <label className={styles.label}>
                {label}
                {required && <span className={styles.required}>*</span>}
            </label>
            <div className={styles.control}>{children}</div>
            {hint && !error && <p className={styles.hint}>{hint}</p>}
            {error && <p className={styles.error}>{error.message}</p>}
        </div>
    );
};

export default FormField;

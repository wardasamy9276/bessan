import React, { useState, useRef } from 'react';
import { MdCloudUpload, MdClose } from 'react-icons/md';
import styles from '@/sass/components/admin/adminImageUpload.module.scss';

interface AdminImageUploadProps {
    label: string;
    onChange: (files: FileList | null) => void;
    multiple?: boolean;
    value?: string | string[];
}

const AdminImageUpload: React.FC<AdminImageUploadProps> = ({
    label,
    onChange,
    multiple = false,
    value
}) => {
    const [previews, setPreviews] = useState<string[]>(
        Array.isArray(value) ? value : value ? [value] : []
    );
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            onChange(files);

            const newPreviews = Array.from(files).map(file => URL.createObjectURL(file));
            if (multiple) {
                setPreviews(prev => [...prev, ...newPreviews]);
            } else {
                setPreviews(newPreviews);
            }
        }
    };

    const removeImage = (index: number) => {
        setPreviews(prev => prev.filter((_, i) => i !== index));
        // In a real app, you'd also need to handle removing from the parent's state
    };

    return (
        <div className={styles.container}>
            <label className={styles.label}>{label}</label>

            <div
                className={styles.dropzone}
                onClick={() => fileInputRef.current?.click()}
            >
                <MdCloudUpload className={styles.uploadIcon} />
                <div className={styles.uploadText}>
                    <strong>Click to upload</strong> or drag and drop
                    <br />
                    <span>jpeg,png,jpg,gif,webp (MAX. 2MB)</span>
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    multiple={multiple}
                    accept="image/*"
                    style={{ display: 'none' }}
                />
            </div>

            <div className={styles.grid}>
                {previews.map((preview, index) => (
                    <div key={index} className={styles.preview}>
                        <img src={preview} alt={`Preview ${index}`} />
                        <button
                            className={styles.removeBtn}
                            onClick={(e) => {
                                e.stopPropagation();
                                removeImage(index);
                            }}
                        >
                            <MdClose />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminImageUpload;

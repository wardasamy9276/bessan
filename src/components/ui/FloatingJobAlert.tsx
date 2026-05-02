import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MdWork, MdClose, MdArrowForward } from 'react-icons/md';
import styles from '@/sass/components/ui/FloatingJobAlert.module.scss';
import { useTranslation } from 'react-i18next';
import useAlertJobStore from '@/store/admin/AlertJobStore';
import { Link } from 'react-router';

export default function FloatingJobAlert() {
    const { getAlertJobData } = useAlertJobStore();
    const { i18n } = useTranslation();
    const [isVisible, setIsVisible] = useState(true);

    const { data, isLoading } = useQuery({
        queryKey: ['alert-job-client'],
        queryFn: getAlertJobData,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    if (isLoading || !data || !data.is_active || !isVisible) return null;

    const text = i18n.language === 'ar' ? data.text_ar : data.text_en;
    const title = i18n.language === 'ar' ? 'إعلان وظيفة' : 'Job Alert';
    const contactText = i18n.language === 'ar' ? 'تفاصيل الإعلان / التقديم' : 'Apply Now';


    return (
        <div className={styles.alertContainer} dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
            <button className={styles.closeBtn} onClick={() => setIsVisible(false)} aria-label="Close alert">
                <MdClose size={20} />
            </button>
            <h4>
                <MdWork size={20} /> {title}
            </h4>
            <p>{text}</p>
            {data.url && (
                <Link
                    to={data.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.applyBtn}
                >
                    {contactText} <MdArrowForward size={18} className={styles.btnIcon} />
                </Link>
            )}
        </div>
    );
}

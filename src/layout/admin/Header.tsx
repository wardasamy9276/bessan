import { MdMenu, MdAccountCircle, MdMenuOpen } from 'react-icons/md';
import type { HeaderAdminLayoutProps } from '@/types/admin/layouts';
import styles from '@/sass/layout/admin/Header.module.scss';

import { useAuthStore } from '@/store/admin/AuthStore';

export default function Header({ onToggleSidebar, isSidebarCollapsed }: HeaderAdminLayoutProps) {
    const { user } = useAuthStore();

    const formatRole = (role: string) => {
        if (!role) return 'Super Admin';
        return role.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    return (
        <header className={styles.header}>
            <div className={styles.left}>
                <button className={styles.toggleButton} onClick={onToggleSidebar}>
                    {isSidebarCollapsed ? <MdMenu size={24} /> : <MdMenuOpen size={24} />}
                </button>
                <h1 className={styles.pageTitle}>بيسان - الإدارة</h1>
            </div>

            <div className={styles.right}>
                <div className={styles.userProfile}>
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>{user?.name || 'Beesan Admin'}</span>
                        <span className={styles.userRole}>{formatRole(user?.roles?.[0]?.name || '')}</span>
                    </div>
                    <div className={styles.avatar}>
                        <MdAccountCircle size={24} />
                    </div>
                </div>
            </div>
        </header>
    );
};

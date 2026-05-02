import React from 'react';
import {
    MdDashboard,
    MdAssignment,
    MdEvent,
    MdAssessment,
    MdGroup,
    MdHandshake,
    MdPhotoLibrary,
    MdClose,
    MdLogout,
    MdLayers,
    MdNewspaper,
    MdMessage,
    MdFamilyRestroom,
    MdChildCare,
    MdElderly,
    MdHomeWork,
    MdHome,
    MdLocalHospital,
    MdAccessible,
    MdMedicalServices,
    MdVolunteerActivism,
    MdStar,
    MdHealing,
    MdInfo,
    MdCampaign,
    MdPeople,
} from 'react-icons/md';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '@/assets/logo.webp';
import type { SidebarAdminLayoutProps } from '@/types/admin/layouts';
import styles from '@/sass/layout/admin/Sidebar.module.scss';
import { useAuthStore } from '@/store/admin/AuthStore';

const navSections = [
    {
        label: 'الرئيسية',
        roles: ['super-admin', 'data-entry', 'social-media'],
        items: [
            { path: '/admin/dashboard', icon: <MdDashboard />, label: 'لوحة التحكم' },
        ],
    },
    {
        label: 'إدارة المحتوى',
        roles: ['super-admin', 'social-media'],
        items: [
            { path: '/admin/programs', icon: <MdLayers />, label: 'البرامج' },
            { path: '/admin/projects', icon: <MdAssignment />, label: 'المشاريع' },
            { path: '/admin/activities', icon: <MdEvent />, label: 'الأنشطة' },
            { path: '/admin/reports', icon: <MdAssessment />, label: 'التقارير' },
            { path: '/admin/news', icon: <MdNewspaper />, label: 'الأخبار' },
            { path: '/admin/about', icon: <MdInfo />, label: 'من نحن' },
            { path: '/admin/photos', icon: <MdPhotoLibrary />, label: 'معرض الصور' },
            { path: '/admin/alert-job', icon: <MdCampaign />, label: 'إعلان وظائف' },
        ],
    },
    {
        label: 'إدارة الفريق',
        roles: ['super-admin'],
        items: [
            { path: '/admin/team', icon: <MdGroup />, label: 'فريق العمل' },
            { path: '/admin/partners', icon: <MdHandshake />, label: 'الشركاء' },
        ],
    },
    {
        label: 'التواصل',
        roles: ['super-admin'],
        items: [
            { path: '/admin/contacts', icon: <MdMessage />, label: 'الرسائل' },
            { path: '/admin/faqs', icon: <MdCampaign />, label: 'الأسئلة الشائعة' },
        ],
    },
    {
        label: 'البيانات الاجتماعية',
        roles: ['super-admin', 'data-entry'],
        items: [
            { path: '/admin/data/family-data', icon: <MdFamilyRestroom />, label: 'بيانات الأسر' },
            { path: '/admin/data/orphans', icon: <MdChildCare />, label: 'الأيتام' },
            { path: '/admin/data/widows-divorced', icon: <MdVolunteerActivism />, label: 'الأرامل والمطلقات' },
            { path: '/admin/data/elderly', icon: <MdElderly />, label: 'كبار السن' },
            { path: '/admin/data/damage-assessments', icon: <MdHomeWork />, label: 'تقييم الأضرار' },
            { path: '/admin/data/displacement-camps', icon: <MdHome />, label: 'مخيمات النزوح' },
            { path: '/admin/data/martyrs', icon: <MdStar />, label: 'الشهداء' },
            { path: '/admin/data/injured', icon: <MdHealing />, label: 'الجرحى' },
            { path: '/admin/data/disabled-persons', icon: <MdAccessible />, label: 'ذوي الإعاقة' },
            { path: '/admin/data/institution-beneficiaries', icon: <MdLocalHospital />, label: 'المستفيدون' },
            { path: '/admin/data/bku-patients', icon: <MdMedicalServices />, label: 'مرضى حساسية القمح ' },
            { path: '/admin/data/chronic-diseases', icon: <MdMedicalServices />, label: 'الأمراض المزمنة' },
            { path: '/admin/data/childrens-department', icon: <MdChildCare />, label: 'الأطفال' },
        ],
    },
    {
        label: 'الإعدادات',
        roles: ['super-admin'],
        items: [
            { path: '/admin/users', icon: <MdPeople />, label: 'إدارة المستخدمين' },
        ],
    },
];

export default function Sidebar({ isOpen, isCollapsed, onClose }: SidebarAdminLayoutProps) {
    const navigate = useNavigate();
    const { logout, user } = useAuthStore();
    
    const userRole = user?.roles?.[0]?.name || 'social-media'; // Default or fallback

    const filteredSections = navSections.filter(section => 
        section.roles.includes(userRole)
    );

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    return (
        <aside
            className={`${styles.sidebar} ${isOpen ? styles.open : ''} ${isCollapsed ? styles.collapsed : ''}`}
        >
            {/* ── Logo ── */}
            <div className={styles.header}>
                <NavLink to="/admin/dashboard" className={styles.logoContainer} onClick={() => { if (window.innerWidth < 1024) onClose(); }}>
                    <img src={logo} alt="Beesan" className={styles.logo} />
                    <div className={styles.logoText}>
                        <span className={styles.logoName}>بيسان</span>
                        <span className={styles.logoSub}>لوحة الإدارة</span>
                    </div>
                </NavLink>
                <button className={styles.closeButton} onClick={onClose} aria-label="إغلاق القائمة">
                    <MdClose size={20} />
                </button>
            </div>

            {/* ── Nav ── */}
            <nav className={styles.nav} role="navigation">
                {filteredSections.map((section) => (
                    <React.Fragment key={section.label}>
                        <span className={styles.sectionLabel}>{section.label}</span>
                        {section.items.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `${styles.navLink} ${isActive ? styles.active : ''}`
                                }
                                onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                            >
                                <span className={styles.icon}>{item.icon}</span>
                                <span className={styles.label}>{item.label}</span>
                            </NavLink>
                        ))}
                    </React.Fragment>
                ))}
            </nav>

            {/* ── Logout ── */}
            <div className={styles.footer}>
                <button className={styles.logoutButton} onClick={handleLogout}>
                    <span className={styles.icon}><MdLogout /></span>
                    <span className={styles.label}>تسجيل الخروج</span>
                </button>
            </div>
        </aside>
    );
};

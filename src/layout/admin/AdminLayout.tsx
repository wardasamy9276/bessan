import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import styles from '@/sass/layout/admin/AdminLayout.module.scss';
import { useAuthStore } from '@/store/admin/AuthStore';

export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated, checkAuth, user } = useAuthStore();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        const isAuth = localStorage.getItem('isAdminAuthenticated');
        if (!isAuth) {
            navigate('/admin/login');
        }
    }, [isAuthenticated, navigate]);

    // Simple role-based path protection (optional, as Sidebar already filters)
    useEffect(() => {
        if (user) {
            const userRole = user.roles?.[0]?.name;
            const path = location.pathname;

            if (userRole === 'data-entry' && path.includes('/admin/news')) {
                navigate('/admin/dashboard');
            }
            if (userRole === 'social-media') {
                const restrictedPaths = ['/admin/data/', '/admin/team', '/admin/partners', '/admin/contacts', '/admin/faqs', '/admin/users'];
                if (restrictedPaths.some(p => path.startsWith(p))) {
                    navigate('/admin/dashboard');
                }
            }
        }
    }, [user, location, navigate]);

    const toggleSidebar = () => {
        if (window.innerWidth < 1024) {
            setIsSidebarOpen(!isSidebarOpen);
        } else {
            setIsSidebarCollapsed(!isSidebarCollapsed);
        }
    };

    if (!localStorage.getItem('isAdminAuthenticated')) {
        return null;
    }

    return (
        <div className={styles.layout}>
            <Sidebar
                isOpen={isSidebarOpen}
                isCollapsed={isSidebarCollapsed}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className={styles.main}>
                <Header
                    onToggleSidebar={toggleSidebar}
                    isSidebarCollapsed={isSidebarCollapsed}
                />

                <main className={styles.content}>
                    <Outlet />
                </main>
            </div>

            {/* Mobile Backdrop */}
            {isSidebarOpen && (
                <div
                    className={styles.backdrop}
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};


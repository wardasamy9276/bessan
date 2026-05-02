
export interface SidebarAdminLayoutProps {
    isOpen: boolean;
    isCollapsed: boolean;
    onClose: () => void;
}

export interface HeaderAdminLayoutProps {
    onToggleSidebar: () => void;
    isSidebarCollapsed: boolean;
}
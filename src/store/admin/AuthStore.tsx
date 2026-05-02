import { create } from 'zustand';
import { login as loginAction, logout as logoutAction } from '@/actions/admin/auth';
import toast from 'react-hot-toast';

interface User {
    id: number;
    name: string;
    email: string;
    roles: Array<{ id: number; name: string }>;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (credentials: Record<string, string>) => Promise<boolean>;
    logout: () => Promise<void>;
    checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    token: null,
    isAuthenticated: false,

    login: async (credentials) => {
        try {
            const result = await loginAction(credentials);
            if (result.status === "success" && result.data) {
                set({
                    user: result.data.user,
                    token: result.data.token,
                    isAuthenticated: true,
                });
                localStorage.setItem('adminToken', result.data.token);
                localStorage.setItem('adminUser', JSON.stringify(result.data.user));
                localStorage.setItem('isAdminAuthenticated', 'true');
                toast.success(result.message);
                return true;
            } else {
                toast.error(result.message || 'خطأ في تسجيل الدخول');
                return false;
            }
        } catch {
            toast.error('حدث خطأ غير متوقع');
            return false;
        }
    },

    logout: async () => {
        const token = get().token;
        if (token) {
            await logoutAction(token);
        }
        set({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        localStorage.removeItem('isAdminAuthenticated');
    },

    checkAuth: () => {
        const token = localStorage.getItem('adminToken');
        const user = localStorage.getItem('adminUser');
        if (token && user) {
            set({
                token,
                user: JSON.parse(user),
                isAuthenticated: true,
            });
        }
    },
}));

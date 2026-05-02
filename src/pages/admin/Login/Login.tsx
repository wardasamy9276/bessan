import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdEmail, MdLock, MdLogin } from 'react-icons/md';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import styles from '@/sass/admin/pages/Login.module.scss';
import logo from '@/assets/logo.webp';
import { useAuthStore } from '@/store/admin/AuthStore';

import { useMutation } from '@tanstack/react-query';

export default function Login() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const loginMutation = useMutation({
        mutationFn: login,
        onSuccess: (success) => {
            if (success) {
                navigate('/admin/dashboard');
            }
        },
    });

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        loginMutation.mutate({ email, password });
    };

    const loading = loginMutation.isPending;


    return (
        <div className={styles.loginPage} dir="rtl">
            <div className={styles.loginCard}>
                <div className={styles.logoContainer}>
                    <img src={logo} alt="Beesan Logo" />
                </div>

                <div className={styles.header}>
                    <span className={styles.badge}>دخول الإدارة</span>
                    <h1>مرحباً بك مجدداً</h1>
                    <p>سجل الدخول للمتابعة إلى لوحة تحكم بيسان الخيرية</p>
                </div>

                <form className={styles.form} onSubmit={handleLogin}>
                    <div className={styles.inputGroup}>
                        <label>البريد الإلكتروني</label>
                        <div className={styles.inputWrapper}>
                            <MdEmail className={styles.icon} />
                            <input
                                type="email"
                                placeholder="example@beesan.org"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className={styles.inputGroup}>
                        <label>كلمة المرور</label>
                        <div className={styles.inputWrapper}>
                            <MdLock className={styles.icon} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <button type="submit" className={styles.loginButton} disabled={loading}>
                        {loading ? (
                            <AiOutlineLoading3Quarters className={styles.loadingIcon} />
                        ) : (
                            <MdLogin size={20} />
                        )}
                        {loading ? 'جاري التحقق...' : 'دخول الآدمن'}
                    </button>
                </form>


            </div>
        </div>
    );
};
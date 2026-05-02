export const stats = [
    { label: 'Total Programs', value: 12, trend: '+2 this month', isUp: true, color: '#2E7D32' },
    { label: 'Total Projects', value: 45, trend: '+5 this month', isUp: true, color: '#1B5E20' },
    { label: 'Total Activities', value: 128, trend: '+12 this month', isUp: true, color: '#4CAF50' },
    { label: 'Total Reports', value: 24, trend: '-1 this month', isUp: false, color: '#8B1C1C' },
    { label: 'Team Members', value: 36, trend: '+3 this month', isUp: true, color: '#5F1212' },
    { label: 'Partners', value: 18, trend: '+2 this month', isUp: true, color: '#B23A3A' },
    { label: 'Total Photos', value: 542, trend: '+48 this month', isUp: true, color: '#1565C0' },
];

export const recentActivities = [
    { id: 1, type: 'create', message: 'New program "Economic Empowerment" created', time: '2 hours ago' },
    { id: 2, type: 'update', message: 'Project "Green Hope" updated', time: '5 hours ago' },
    { id: 3, type: 'delete', message: 'Old report removed from system', time: 'Yesterday' },
];

export const programs = [
    { id: 1, name_ar: 'التمكين الاقتصادي', name_en: 'Economic Empowerment', description_ar: 'تعزيز القدرات الاقتصادية للفئات المهمشة...', description_en: 'Enhancing economic capabilities of marginalized groups...', image: 'https://picsum.photos/401' },
    { id: 2, name_ar: 'التعليم والتدريب', name_en: 'Education and Training', description_ar: 'توفير فرص تعليمية وتدريبية عالية الجودة...', description_en: 'Providing high-quality educational and training opportunities...', image: 'https://picsum.photos/402' },
];

export const projects = [
    { id: 1, program_id: 1, name_ar: 'مشروع الأمل الأخضر', name_en: 'Green Hope Project', donor_ar: 'التعاون الدولي', donor_en: 'International Cooperation', status: 'Active', budget: '$50,000' },
    { id: 2, program_id: 2, name_ar: 'أكاديمية المستقبل', name_en: 'Future Academy', donor_ar: 'مؤسسة التعليم', donor_en: 'Education Foundation', status: 'Completed', budget: '$35,000' },
];

export const activities = [
    { id: 1, project_id: 1, name_ar: 'ورشة عمل حول الزراعة', name_en: 'Agriculture Workshop', date: '2026-03-15', location_ar: 'رام الله', location_en: 'Ramallah' },
    { id: 2, project_id: 1, name_ar: 'توزيع شتلات زراعية', name_en: 'Seedling Distribution', date: '2026-03-20', location_ar: 'غزة', location_en: 'Gaza' },
];

export const reports = [
    { id: 1, name_ar: 'التقرير السنوي 2025', name_en: 'Annual Report 2025', date: '2026-01-10', type: 'Annual', size: '2.5 MB' },
    { id: 2, name_ar: 'تقرير الربع الأول', name_en: 'Q1 Progress Report', date: '2026-04-05', type: 'Quarterly', size: '1.2 MB' },
];

export const team = [
    { id: 1, name_ar: 'أحمد علي', name_en: 'Ahmed Ali', role_ar: 'مدير المشاريع', role_en: 'Project Manager', image: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name_ar: 'سارة خالد', name_en: 'Sara Khaled', role_ar: 'منسقة برامج', role_en: 'Program Coordinator', image: 'https://i.pravatar.cc/150?u=2' },
];

export const partners = [
    { id: 1, name_ar: 'اليونيسف', name_en: 'UNICEF', logo: 'https://logo.clearbit.com/unicef.org' },
    { id: 2, name_ar: 'برنامج الأمم المتحدة الإنمائي', name_en: 'UNDP', logo: 'https://logo.clearbit.com/undp.org' },
];

export const photos = [
    { id: 1, title_ar: 'توزيع المساعدات', title_en: 'Aid Distribution', image: 'https://picsum.photos/800/600?random=1' },
    { id: 2, title_ar: 'جلسة تدريبية', title_en: 'Training Session', image: 'https://picsum.photos/800/600?random=2' },
    { id: 3, title_ar: 'مؤتمر صحفي', title_en: 'Press Conference', image: 'https://picsum.photos/800/600?random=3' },
];

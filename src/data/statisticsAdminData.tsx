
import {
    MdGridView, MdFolderOpen, MdAssignment, MdEventNote,
    MdDescription, MdPeople, MdHandshake, MdPhotoLibrary,
    MdNewspaper, MdMessage, MdFamilyRestroom, MdChildCare,
    MdElderly, MdHomeWork, MdHome, MdStar, MdHealing,
    MdAccessible, MdLocalHospital, MdMedicalServices, MdVolunteerActivism,
    MdHelpOutline, MdToys
} from 'react-icons/md';


const STATS_CONFIG: Record<string, { icon: React.ReactNode, color: string, bgColor: string }> = {
    'البرامج': { icon: <MdGridView />, color: '#6C63FF', bgColor: 'rgba(108,99,255,0.12)' },
    'المشاريع': { icon: <MdFolderOpen />, color: '#22C55E', bgColor: 'rgba(34,197,94,0.12)' },
    'النشاطات': { icon: <MdEventNote />, color: '#38BDF8', bgColor: 'rgba(56,189,248,0.12)' },
    'التقارير': { icon: <MdDescription />, color: '#F59E0B', bgColor: 'rgba(245,158,11,0.12)' },
    'الفرق': { icon: <MdPeople />, color: '#EC4899', bgColor: 'rgba(236,72,153,0.12)' },
    'الشركاء': { icon: <MdHandshake />, color: '#A78BFA', bgColor: 'rgba(167,139,250,0.12)' },
    'الصور والوثائقيات': { icon: <MdPhotoLibrary />, color: '#34D399', bgColor: 'rgba(52,211,153,0.12)' },
    'الاخبار': { icon: <MdNewspaper />, color: '#FB923C', bgColor: 'rgba(251,146,60,0.12)' },
    'رسائل الدعم': { icon: <MdMessage />, color: '#607D8B', bgColor: 'rgba(96,125,139,0.12)' },
    'بيانات الأسر': { icon: <MdFamilyRestroom />, color: '#14B8A6', bgColor: 'rgba(20,184,166,0.12)' },
    'الأيتام': { icon: <MdChildCare />, color: '#8B5CF6', bgColor: 'rgba(139,92,246,0.12)' },
    'الأرامل والمطلقات': { icon: <MdVolunteerActivism />, color: '#F43F5E', bgColor: 'rgba(244,63,94,0.12)' },
    'كبار السن': { icon: <MdElderly />, color: '#0EA5E9', bgColor: 'rgba(14,165,233,0.12)' },
    'تقييم الأضرار': { icon: <MdHomeWork />, color: '#F59E0B', bgColor: 'rgba(245,158,11,0.12)' },
    'مخيمات النزوح': { icon: <MdHome />, color: '#84CC16', bgColor: 'rgba(132,204,22,0.12)' },
    'الشهداء': { icon: <MdStar />, color: '#EF4444', bgColor: 'rgba(239,68,68,0.12)' },
    'الجرحى': { icon: <MdHealing />, color: '#F59E0B', bgColor: 'rgba(245,158,11,0.12)' },
    'ذوو الإعاقة': { icon: <MdAccessible />, color: '#10B981', bgColor: 'rgba(16,185,129,0.12)' },
    'المستفيدون من المؤسسة': { icon: <MdLocalHospital />, color: '#3B82F6', bgColor: 'rgba(59,130,246,0.12)' },
    'مرضى حساسية القمح': { icon: <MdMedicalServices />, color: '#EAB308', bgColor: 'rgba(234,179,8,0.12)' },
    'الأمراض المزمنة': { icon: <MdMedicalServices />, color: '#EC4899', bgColor: 'rgba(236,72,153,0.12)' },
    'الأسئلة الشائعة': { icon: <MdHelpOutline />, color: '#4ADE80', bgColor: 'rgba(74,222,128,0.12)' },
    ' الأطفال': { icon: <MdToys />, color: '#F472B6', bgColor: 'rgba(244,114,182,0.12)' },
};

const ITEM_LABELS: Record<string, { label: string, color: 'success' | 'info' | 'warning' | 'danger' }> = {
    news: { label: 'خبر جديد', color: 'success' },
    activities: { label: 'نشاط جديد', color: 'info' },
    projects: { label: 'مشروع جديد', color: 'success' },
    programs: { label: 'برنامج جديد', color: 'warning' },
    teams: { label: 'عضو فريق جديد', color: 'info' },
    partners: { label: 'شريك جديد', color: 'warning' },
    photos_documentaries: { label: 'وسائط جديدة', color: 'success' },
    reports: { label: 'تقرير جديد', color: 'danger' },
    family_data: { label: 'أسرة جديدة', color: 'info' },
    orphans: { label: 'يتيم جديد', color: 'success' },
    widows_divorced: { label: 'حالة جديدة', color: 'warning' },
    elderly: { label: 'مسن جديد', color: 'success' },
    martyrs: { label: 'شهيد مسجل', color: 'danger' },
    injured: { label: 'مصاب مسجل', color: 'warning' },
};

const QUICK = [
    { label: 'إضافة خبر جديد', to: '/admin/news', icon: <MdNewspaper />, color: '#FB923C', bg: 'rgba(251,146,60,0.15)' },
    { label: 'إضافة برنامج', to: '/admin/programs', icon: <MdGridView />, color: '#6C63FF', bg: 'rgba(108,99,255,0.15)' },
    { label: 'إضافة مشروع', to: '/admin/projects', icon: <MdFolderOpen />, color: '#22C55E', bg: 'rgba(34,197,94,0.15)' },
    { label: 'رفع تقرير', to: '/admin/reports', icon: <MdAssignment />, color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
];


export { STATS_CONFIG, ITEM_LABELS, QUICK };

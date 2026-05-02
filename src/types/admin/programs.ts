import type { BaseResponse, Meta } from "../pagination";

export interface TargetGroup {
    category: string;
    description: string;
}

export interface ProgramComponent {
    title: string;
    items: string[];
}

export interface AdminProgram {
    id: number;
    name_ar: string;
    name_en: string;
    description_ar: string;
    description_en: string;
    image: string;
    over_goal_ar: string;
    over_goal_en: string;
    sub_goals_ar: string[];
    sub_goals_en: string[];
    target_group_ar: TargetGroup[];
    target_group_en: TargetGroup[];
    program_components_ar: ProgramComponent[];
    program_components_en: ProgramComponent[];
    expected_results_ar: string[];
    expected_results_en: string[];
    implementation_methodology_ar: string[];
    implementation_methodology_en: string[];
    importance_ar: string;
    importance_en: string;
    created_at: string;
}

export interface AdminProgramsResponse extends BaseResponse {
    data: AdminProgram[];
    pagination: Meta;
}

export interface AdminProgramDetailResponse extends BaseResponse {
    data: AdminProgram;
}

export interface AdminProgramFormData {
    name_ar: string;
    name_en: string;
    description_ar: string;
    description_en: string;
    image?: FileList;
    over_goal_ar: string;
    over_goal_en: string;
    sub_goals_ar: string[];
    sub_goals_en: string[];
    target_group_ar: TargetGroup[];
    target_group_en: TargetGroup[];
    program_components_ar: ProgramComponent[];
    program_components_en: ProgramComponent[];
    expected_results_ar: string[];
    expected_results_en: string[];
    implementation_methodology_ar: string[];
    implementation_methodology_en: string[];
    importance_ar: string;
    importance_en: string;
}


export interface ProgramsAdminStore {
    isModalOpen: boolean;
    editingItem: AdminProgram | null;
    meta: Meta;
    programs: AdminProgram[];
    previewUrl: string;
    setPreviewUrl: (url: string) => void;
    isDeleteModalOpen: boolean;
    itemToDelete: AdminProgram | null;
    openAdd: () => void;
    openEdit: (item: AdminProgram) => void;
    closeModal: () => void;
    openDeleteModal: (item: AdminProgram) => void;
    closeDeleteModal: () => void;
    handleCreateProgram: (data: AdminProgramFormData) => Promise<BaseResponse>;
    handleUpdateProgram: (id: number, data: AdminProgramFormData) => Promise<BaseResponse>;
    handleDeleteProgram: (id: number) => Promise<BaseResponse>;
    setPage: (page: number) => Promise<void>;
    handleGetPrograms: (page: number) => Promise<AdminProgramsResponse>;
}
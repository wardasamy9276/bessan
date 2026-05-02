import type { Meta } from "../pagination";

export interface Activity {
    id: number;
    project_id: number;
    name: string;
    duration: string;
    description: string;
    images: string[];
    created_at: string;
}

export interface Project {
    id: number;
    program_id: number;
    name: string;
    duration: string;
    target_area: string;
    donor_name: string;
    target_group: string;
    description: string;
    images: string[];
    activities?: Activity[];
    created_at: string;
}

export interface ProgramTargetGroup {
    category: string;
    description: string;
}

export interface ProgramComponent {
    title: string;
    items: string[];
}

export interface Program {
    id: number;
    name: string;
    description: string;
    image: string;
    sub_goals?: string[];
    target_group?: ProgramTargetGroup[];
    program_components?: ProgramComponent[];
    expected_results?: string[];
    implementation_methodology?: string[];
    importance?: string;
    projects?: Project[];
    created_at: string;
}

export interface ProgramsResponse {
    data: Program[];
    pagination: Meta | null;
}

export interface ProgramDetailResponse {
    status: string;
    data: Program;
    pagination: Meta | null;
}

export interface ProjectsResponse {
    data: Project[];
    pagination: Meta | null;
}

export interface ProjectDetailResponse {
    status: string;
    data: Project;
    pagination: Meta | null;
}

export interface ProgramsClientStore {
    programs: Program[];
    programDetail: Program | null;
    meta: Meta;
    programDetailMeta: Meta;
    handleGetPrograms: (page?: number) => Promise<ProgramsResponse>;
    handleGetProgram: (id: string | number, page?: number, per_page?: number) => Promise<ProgramDetailResponse>;
    setPage: (page: number) => Promise<void>;
}

export interface ProjectsClientStore {
    projects: Project[];
    project: Project | null;
    meta: Meta;
    projectDetailMeta: Meta;
    handleGetProjects: (page?: number) => Promise<ProjectsResponse>;
    handleGetProject: (id: string | number, page?: number, per_page?: number) => Promise<ProjectDetailResponse>;
    setPage: (page: number) => Promise<void>;
}


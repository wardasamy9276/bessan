import type { Meta } from "../pagination";

interface TeamMember {
    name: string;
    position: string;
    degree: string;
    job_title: string;
    image: string;
}

interface TeamListResponse {
    status: string;
    data: TeamMember[];
    pagination: Meta;
}

export interface TeamClientStore {
    team: TeamMember[];
    meta: Meta;
    handleGetTeam: (page: number) => Promise<TeamListResponse>;
    setPage: (page: number) => Promise<void>;

}

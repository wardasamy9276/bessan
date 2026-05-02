export interface OurImpactData {
    projects_count: number;
    beneficiaries_count: number;
    partners_count: number;
    years_of_experience: number;
}

export interface OurImpactStore {
    impact: OurImpactData | null;
    handleGetOurImpact: () => Promise<{ data: OurImpactData }>;
}

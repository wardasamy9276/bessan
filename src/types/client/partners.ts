export interface Partner {
    id: number;
    image: string;
}

export interface PartnersResponse {
    data: Partner[];
}

export interface PartnerClientStore {
    handleGetPartners: () => Promise<PartnersResponse>;
}

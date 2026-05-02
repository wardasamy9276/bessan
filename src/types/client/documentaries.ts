import type { Meta } from "../pagination";

type Documentary = {
    id: number;
    image: string;
}

export interface DocumentariesClientStore {
    documentaries: Documentary[] | null;
    meta: Meta
    handleGetDocumentaries: (page: number) => Promise<Documentary[] | null>;
    setPage: (page: number) => Promise<void>;
}
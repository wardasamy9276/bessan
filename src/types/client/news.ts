import type { Meta } from "../pagination";

export interface NewsItem {
    id: number;
    title: string;
    content: string;
    main_image: string;
    gallery: string[];
    video: string | null;
    published_at: string;
    created_at: string;
}

export interface NewsResponse {
    status: string;
    data: NewsItem[];
    pagination: Meta;
}

export interface SingleNewsResponse {
    status: string;
    data: NewsItem;
    pagination: null;
}

export interface NewsClientStore {
    news: NewsItem[];
    newsDetail: NewsItem | null;
    meta: Meta;
    handleGetNews: (page?: number) => Promise<NewsResponse>;
    handleGetSingleNews: (id: string | number) => Promise<SingleNewsResponse>;
    setPage: (page: number) => Promise<void>;
}

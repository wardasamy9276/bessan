export interface Meta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
}

export interface Pagination {
    meta: Meta;
}

export interface BaseResponse {
    status: 'success' | 'error';
    message: string;
}

export interface ApiResponse<T> extends BaseResponse {
    data: T;
}

export interface ApiPaginatedResponse<T> extends BaseResponse {
    data: T;
    pagination: Meta;
}
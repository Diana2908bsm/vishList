export type GiftType = 'diana' | 'danya' | 'shared';

export interface IGift {
    id: string;
    name: string;
    url: string;
    type: GiftType;
    price: number | null;
    is_reserved: boolean;
    reserved_at: string | null;
    image_url: string | null;
    created_at: string;
    updated_at: string;
}

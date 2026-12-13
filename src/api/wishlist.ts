const BASE_URL = 'https://mdanya.ru';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
        },
    });

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    // DELETE returns 204 No Content
    if (response.status === 204) {
        return {} as T;
    }

    return response.json();
}

export const wishlistApi = {
    // Получить все товары (опционально с фильтром по type)
    getItems(type?: string) {
        const params = type ? `?type=${type}` : '';
        return request<import('../types').IGift[]>(`/api/items${params}`);
    },

    // Получить один товар
    getItem(id: string) {
        return request<import('../types').IGift>(`/api/items/${id}`);
    },

    // Создать товар
    createItem(data: { name: string; url: string; type: import('../types').GiftType; image_url?: string }) {
        return request<import('../types').IGift>('/api/items', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    // Обновить товар
    updateItem(id: string, data: Partial<{ name: string; url: string; type: import('../types').GiftType; image_url: string }>) {
        return request<import('../types').IGift>(`/api/items/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        });
    },

    // Удалить товар
    deleteItem(id: string) {
        return request<void>(`/api/items/${id}`, {
            method: 'DELETE',
        });
    },

    // Забронировать / разбронировать
    toggleReserve(id: string) {
        return request<import('../types').IGift>(`/api/items/${id}/reserve`, {
            method: 'POST',
        });
    },
};

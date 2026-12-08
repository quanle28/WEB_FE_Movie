import { useQuery } from '@tanstack/react-query';

export const useActorDetail = (slug: string) => {
    return useQuery({
        queryKey: ['actor-detail', slug],
        queryFn: async () => {
            const token = localStorage.getItem('token');
            const headers: HeadersInit = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;

            const res = await fetch(`http://localhost:8080/user/person/${slug}`, {
                headers
            });
            if (!res.ok) throw new Error("Failed to fetch actor");
            return res.json(); // Trả về PersonDetailResponse
        },
        enabled: !!slug // Chỉ chạy khi có slug
    });
};

import { useQuery } from '@tanstack/react-query';
import { Movie } from '../data/mockData';

export const useMovieDetail = (slug: string) => {
    return useQuery({
        queryKey: ['movie-detail', slug],
        queryFn: async () => {
            // Lấy token để Backend biết user nào đang xem (để check isMovieLove)
            const token = localStorage.getItem('token');
            const headers: HeadersInit = { 'Content-Type': 'application/json' };
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(`http://localhost:8080/movie/detail/${slug}`, {
                headers
            });

            if (!response.ok) {
                throw new Error("Không thể tải thông tin phim");
            }

            return response.json() as Promise<Movie>;
        },
        enabled: !!slug, // Chỉ chạy khi có slug
    });
};

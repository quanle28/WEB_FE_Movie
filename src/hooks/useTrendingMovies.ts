import { useQuery } from '@tanstack/react-query';
import { Movie } from '../data/mockData'; // Hoặc type Movie của bạn

export const useTrendingMovies = () => {
    return useQuery({
        queryKey: ['trending-movies'],
        queryFn: async () => {
            const token = localStorage.getItem('token');
            const headers: HeadersInit = { 'Content-Type': 'application/json' };
            // Gửi token nếu có (để Backend check xem user đã like phim chưa)
            if (token) headers['Authorization'] = `Bearer ${token}`;

            const res = await fetch('http://localhost:8080/movie/trending', { headers });

            if (!res.ok) throw new Error("Failed to fetch trending");

            return res.json() as Promise<Movie[]>;
        },
        // Giữ data trong cache 5 phút để đỡ gọi API nhiều lần
        staleTime: 5 * 60 * 1000,
    });
};

import { useQuery } from '@tanstack/react-query';
import { Movie } from '../data/mockData';

export const useRecommendMovies = () => {
    // 1. Lấy token ra ngoài để dùng cho biến 'enabled'
    const token = localStorage.getItem('token');

    return useQuery({
        queryKey: ['recommend-movies-history'], // Đặt tên key khác biệt chút để tránh trùng cache
        queryFn: async () => {
            const headers: HeadersInit = {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` // Chắc chắn có token mới chạy vào đây
            };

            // 2. SỬA URL CHO KHỚP VỚI CONTROLLER SPRING BOOT
            const res = await fetch('http://localhost:8080/movie/recommendAll', {
                method: 'GET',
                headers
            });

            if (!res.ok) {
                // Xử lý riêng trường hợp hết hạn token (401) hoặc lỗi server
                if (res.status === 401) {
                    throw new Error("Unauthorized - Vui lòng đăng nhập lại");
                }
                throw new Error("Failed to fetch recommendations");
            }

            return res.json() as Promise<Movie[]>;
        },
        // 3. QUAN TRỌNG: Chỉ gọi API khi ĐÃ CÓ TOKEN
        // Nếu token là null/undefined -> query này sẽ ở trạng thái 'idle' và không bao giờ gọi fetch
        enabled: !!token,

        // Cache 5 phút (Người dùng xem 1 phim thì gu chưa đổi ngay lập tức đâu)
        // staleTime: 5 * 60 * 1000,

        // Không retry nếu lỗi 401 (Lỗi quyền thì retry cũng vô ích)
        retry: (failureCount, error) => {
            if (error.message.includes("Unauthorized")) return false;
            return failureCount < 2;
        }
    });
};

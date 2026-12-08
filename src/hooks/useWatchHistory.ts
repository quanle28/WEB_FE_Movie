import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Movie } from '../data/mockData';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

export const useWatchHistory = () => {
    const queryClient = useQueryClient();
    const token = localStorage.getItem('token');
    const isLoggedIn = !!token;

    // 1. LẤY DANH SÁCH LỊCH SỬ
    const { data: historyMovies = [], isLoading } = useQuery({
        queryKey: ['watch-history'],
        queryFn: async () => {
            const response = await fetch('http://localhost:8080/user/history', {
                headers: getAuthHeaders()
            });
            if (!response.ok) return []; // Trả về rỗng nếu lỗi (hoặc chưa login)
            return response.json() as Promise<Movie[]>;
        },
        enabled: isLoggedIn,

        // (Tùy chọn) Tắt tự động refetch khi window focus để tránh spam lỗi nếu token hết hạn
        refetchOnWindowFocus: false
    });

    // 2. THÊM VÀO LỊCH SỬ
    const addToHistoryMutation = useMutation({
        mutationFn: async (movieId: number) => {
            const token = localStorage.getItem('token');
            if (!token) return; // Chưa đăng nhập thì thôi

            await fetch(`http://localhost:8080/user/history/${movieId}`, {
                method: 'POST',
                headers: getAuthHeaders()
            });
        },
        onSuccess: () => {
            // Refresh lại list lịch sử nếu đang ở trang lịch sử
            queryClient.invalidateQueries({ queryKey: ['watch-history'] });
        }
    });

    return {
        historyMovies,
        isLoading,
        addToHistory: addToHistoryMutation.mutate
    };
};

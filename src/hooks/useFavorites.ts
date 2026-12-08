import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Movie, Actor } from '../data/mockData';

// Helper function để lấy headers
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

export const useFavorites = () => {
    const queryClient = useQueryClient();

    // 1. LẤY DANH SÁCH PHIM YÊU THÍCH
    const { data: favoriteMovies = [], isLoading: isLoadingMovies } = useQuery({
        queryKey: ['favorite-movies'],
        queryFn: async () => {
            const response = await fetch('http://localhost:8080/user/watch-list', {
                headers: getAuthHeaders()
            });
            if (!response.ok) throw new Error('Lỗi tải danh sách phim');
            return response.json() as Promise<Movie[]>;
        }
    });

    // 2. LẤY DANH SÁCH DIỄN VIÊN YÊU THÍCH
    const { data: favoriteActors = [], isLoading: isLoadingActors } = useQuery({
        queryKey: ['favorite-actors'],
        queryFn: async () => {
            const response = await fetch('http://localhost:8080/user/actor', {
                headers: getAuthHeaders()
            });
            if (!response.ok) throw new Error('Lỗi tải danh sách diễn viên');

            // Map dữ liệu từ Backend (CastResponse) sang Frontend (Actor) nếu cần
            // Ví dụ Backend trả về "fullName" nhưng FE dùng "name"
            const data = await response.json();
            return data.map((item: any) => ({
                ...item,
                id: item.id,
                name: item.name || item.fullName, // Map trường tên
                // image: item.image || item.avatarUrl // Map trường ảnh
            })) as Actor[];
        }
    });

    // 3. XÓA PHIM KHỎI YÊU THÍCH
    const removeMovieMutation = useMutation({
        mutationFn: async (id: number) => {
            const response = await fetch(`http://localhost:8080/user/watch-list/${id}`, {
                method: 'DELETE',
                headers: getAuthHeaders()
            });
            if (!response.ok) throw new Error('Xóa thất bại');
        },
        onSuccess: () => {
            toast.success("Đã xóa phim khỏi danh sách!");
            // Refresh lại danh sách phim
            queryClient.invalidateQueries({ queryKey: ['favorite-movies'] });
            // Cập nhật cả danh sách phim ở trang chủ để tim chuyển thành trắng
            queryClient.invalidateQueries({ queryKey: ['movies'] });
        },
        onError: () => toast.error("Có lỗi xảy ra khi xóa phim.")
    });

    // 4. XÓA DIỄN VIÊN KHỎI YÊU THÍCH
    const removeActorMutation = useMutation({
        mutationFn: async (id: number) => {
            const response = await fetch(`http://localhost:8080/user/actor/${id}`, {
                method: 'DELETE',
                headers: getAuthHeaders()
            });
            if (!response.ok) throw new Error('Xóa thất bại');
        },
        onSuccess: () => {
            toast.success("Đã xóa diễn viên khỏi danh sách!");
            queryClient.invalidateQueries({ queryKey: ['favorite-actors'] });
        },
        onError: () => toast.error("Có lỗi xảy ra khi xóa diễn viên.")
    });

    return {
        favoriteMovies,
        favoriteActors,
        isLoading: isLoadingMovies || isLoadingActors,
        removeMovie: removeMovieMutation.mutate,
        removeActor: removeActorMutation.mutate
    };
};

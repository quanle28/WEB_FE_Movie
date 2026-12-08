import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export interface AdminComment {
    id: number;
    content: string;
    userFullName: string;
    userEmail: string;
    userAvatar: string;
    movieTitle: string;
    episodeTitle?: string;
    isApproved: boolean;
    isSpoiler: boolean;
    createdAt: string;
}


const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

export const useAdminComments = () => {
    const queryClient = useQueryClient();

    // 1. Lấy danh sách
    const { data: comments = [], isLoading } = useQuery({
        queryKey: ['admin-comments'],
        queryFn: async () => {
            const res = await fetch(`http://localhost:8080/movie/admin-comment`, { headers: getAuthHeaders() });
            if (!res.ok) throw new Error('Lỗi tải bình luận');
            return res.json() as Promise<AdminComment[]>;
        }
    });

    // 2. Toggle Status (Chặn/Mở)
    const toggleMutation = useMutation({
        mutationFn: async (id: number) => {
            const res = await fetch(`http://localhost:8080/movie/comment/${id}/status`, {
                method: 'PATCH',
                headers: getAuthHeaders(),
            });
            if (!res.ok) throw new Error('Lỗi cập nhật trạng thái');
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-comments'] });
        }
    });

    // 3. Xóa
    const deleteMutation = useMutation({
        mutationFn: async (id: number) => {
            const res = await fetch(`http://localhost:8080/movie/admin-comment/${id}`, {
                method: 'DELETE',
                headers: getAuthHeaders(),
            });
            if (!res.ok) throw new Error('Lỗi xóa bình luận');
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-comments'] });
        }
    });

    return { comments, isLoading, toggleMutation, deleteMutation };
};

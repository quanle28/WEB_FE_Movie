import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Định nghĩa kiểu dữ liệu khớp với UsersResponse.java
export interface UserDTO {
    id: number;
    email: string;
    username: string;
    fullName: string;
    avatarUrl: string;
    phone: string;
    dateOfBirth: string; // Java LocalDate trả về chuỗi "YYYY-MM-DD"
    gender: string;
    role: string;
    isActive: boolean;
    password?: string; // Thêm trường này nếu form gửi lên (dù response không trả về)
}

const API_URL = 'http://localhost:8080/user';

// Hàm lấy Header kèm Token
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

// --- 1. LẤY DANH SÁCH ---
export const useUsers = (searchTerm: string) => {
    return useQuery({
        queryKey: ['users'], // Có thể thêm searchTerm vào key nếu backend hỗ trợ search server-side
        queryFn: async () => {
            const res = await fetch('http://localhost:8080/user/', { headers: getAuthHeaders() });
            if (!res.ok) throw new Error('Lỗi tải danh sách người dùng');
            const data: UserDTO[] = await res.json();

            // Nếu backend chưa làm search, ta lọc tạm ở Client
            if (!searchTerm) return data;
            const lowerTerm = searchTerm.toLowerCase();
            return data.filter(u =>
                u.fullName?.toLowerCase().includes(lowerTerm) ||
                u.email?.toLowerCase().includes(lowerTerm)
            );
        }
    });
};

// --- XÓA ---
export const useDeleteUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => {
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
                headers: getAuthHeaders(),
            });
            if (!res.ok) throw new Error('Lỗi xóa người dùng');
            return res.text();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            alert('Xóa thành công!');
        },
        onError: (err: any) => alert(err.message)
    });
};

import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import { Movie } from '../data/mockData';

const fetchMovies = async (textSearch: string): Promise<Movie[]> => {
    const bodyData = { textSearch: textSearch };

    // 👇 1. LẤY TOKEN TỪ LOCALSTORAGE (Code cũ chắc chắn đang thiếu đoạn này)
    const token = localStorage.getItem('token');

    // 👇 2. CHUẨN BỊ HEADERS
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    // 👇 3. NẾU CÓ TOKEN THÌ GẮN VÀO (Để Backend biết ai đang xem mà check tim đỏ)
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    // 👇 4. GỌI API VỚI HEADERS ĐÃ TẠO
    const response = await fetch('http://localhost:8080/movie/search', {
        method: 'POST',
        headers: headers, // <-- Quan trọng: Phải truyền headers vào đây
        body: JSON.stringify(bodyData)
    });

    if (!response.ok) {
        throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data.movieSearch || [];
};

const deleteMovieApi = async (movieId: number): Promise<void> => {
    const token = localStorage.getItem('token');

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    // Xóa phim chắc chắn cần quyền Admin/User nên bắt buộc gửi Token
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    // Giả sử API Back-end của bạn là DELETE /movie/{id}
    // Bạn hãy sửa đường dẫn này nếu Back-end quy định khác (ví dụ: /movie/delete/{id})
    const response = await fetch(`http://localhost:8080/movie/${movieId}`, {
        method: 'DELETE',
        headers: headers,
    });

    if (!response.ok) {
        throw new Error('Không thể xóa phim. Vui lòng thử lại.');
    }
};


// 2. Hook nhận tham số (mặc định là rỗng)
export const useMovies = (searchText: string = "") => {
    return useQuery({
        // 3. QUAN TRỌNG: Thêm searchText vào queryKey
        // Khi searchText thay đổi -> React Query tự coi là cache cũ -> Gọi lại API
        queryKey: ['movies', searchText, localStorage.getItem('token')],
        // Truyền searchText vào hàm fetch
        queryFn: () => fetchMovies(searchText),

        staleTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
        // Giữ lại dữ liệu cũ trong lúc đang load dữ liệu mới (giúp UI đỡ giật)
        placeholderData: (previousData) => previousData,
    });
};

export const useDeleteMovie = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (movieId: number) => deleteMovieApi(movieId),

        // Khi xóa thành công
        onSuccess: () => {
            // 1. Làm mới lại danh sách phim ngay lập tức (không cần F5)
            // Nó sẽ khớp với queryKey ['movies', ...] ở trên để gọi lại API search
            queryClient.invalidateQueries({ queryKey: ['movies'] });

            // Có thể thêm thông báo thành công ở đây nếu muốn (ví dụ: toast.success)
            console.log("Xóa phim thành công!");
        },

        // Khi có lỗi
        onError: (error) => {
            console.error("Lỗi khi xóa:", error);
            // Hiển thị thông báo lỗi cho user
        }
    });
};

// Hàm gọi tăng view
export const increaseViewCount = async (movieId: number) => {
    try {
        await fetch(`http://localhost:8080/movie/view/${movieId}`, {
            method: 'POST',
            // Không cần header Authorization vì ai cũng được tăng view
        });
    } catch (error) {
        console.error("Lỗi tăng view:", error);
    }
};

const API_URL = 'http://localhost:8080/movie';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token'); // Hoặc nơi bạn lưu token
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` // Token gửi kèm đây
    };
};

// --- HOOK THÊM MỚI (POST) ---
export const useAddMovie = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newMovie: Partial<Movie>) => {
            const response = await fetch(`http://localhost:8080/movie/`, {
                method: 'POST', // Khai báo method
                headers: getAuthHeaders(), // Gọi hàm lấy headers
                body: JSON.stringify(newMovie), // Bắt buộc phải stringify body
            });

            // Fetch không tự ném lỗi khi gặp 400/500, phải tự check
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || 'Lỗi khi thêm phim');
            }

            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['movies']);
            alert('Thêm phim thành công!');
        },
        onError: (error: any) => {
            console.error(error);
            alert(error.message);
        }
    });
};

// --- HOOK CẬP NHẬT (PATCH) ---
export const useUpdateMovie = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: { id: number | string, movie: Partial<Movie> }) => {
            const response = await fetch(`${API_URL}/${data.id}`, {
                method: 'POST', // Khai báo method
                headers: getAuthHeaders(),
                body: JSON.stringify(data.movie),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || 'Lỗi khi cập nhật phim');
            }

            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['movies']);
            alert('Cập nhật phim thành công!');
        },
        onError: (error: any) => {
            console.error(error);
            alert(error.message);
        }
    });
};



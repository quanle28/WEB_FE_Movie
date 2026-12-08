import { useState } from 'react';
import { toast } from 'react-toastify';
import {useQueryClient} from "@tanstack/react-query";

export const useWatchList = () => {
    const [isLoading, setIsLoading] = useState(false);
    const queryClient = useQueryClient(); // 👈 Lấy instance của queryClient

    // Hàm này nhận vào ID phim và trạng thái hiện tại (đang thích hay chưa)
    const toggleWatchlist = async (movieId: number, isCurrentlyLoved: boolean): Promise<boolean> => {
        const token = localStorage.getItem('token');
        if (!token) {
            toast.warning("Vui lòng đăng nhập để sử dụng tính năng này!");
            return false; // Trả về false báo hiệu thất bại
        }

        setIsLoading(true);
        try {
            let response;
            // 👇 LOGIC QUAN TRỌNG:
            if (isCurrentlyLoved) {
                // Nếu đang thích -> Gọi API XÓA (DELETE)
                // Lưu ý: Kiểm tra lại đường dẫn API backend của bạn xem là /movie/ hay /user/
                response = await fetch(`http://localhost:8080/user/watch-list/${movieId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}` // DELETE thường không cần Content-Type json
                    }
                });
            } else {
                // Nếu chưa thích -> Gọi API THÊM (POST)
                response = await fetch(`http://localhost:8080/user/watch-list/${movieId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
            }

            if (response.ok) {
                // Thông báo dựa trên hành động vừa làm
                if (isCurrentlyLoved) {
                    toast.info("Đã xóa khỏi danh sách yêu thích");
                } else {
                    toast.success("Đã thêm vào danh sách yêu thích!");
                }
                await queryClient.invalidateQueries({ queryKey: ['movies'] });

                return true; // Thành công
            } else {
                toast.error("Thao tác thất bại.");
                return false;
            }
        } catch (error) {
            console.error(error);
            toast.error("Lỗi kết nối server.");
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    return { toggleWatchlist, isLoading };
};

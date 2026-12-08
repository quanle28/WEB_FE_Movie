import { useState } from 'react';
import { toast } from 'react-toastify';
import { useQueryClient } from '@tanstack/react-query';

export const useActorList = () => {
    const [isLoading, setIsLoading] = useState(false);
    const queryClient = useQueryClient();

    const toggleActorList = async (actorId: number, isCurrentlyLoved: boolean): Promise<boolean> => {
        const token = localStorage.getItem('token');
        if (!token) {
            toast.warning("Vui lòng đăng nhập để sử dụng tính năng này!");
            return false;
        }

        setIsLoading(true);
        try {
            // URL API Backend của bạn (theo code UserApi bạn đã gửi trước đó)
            const url = `http://localhost:8080/user/actor/${actorId}`;
            let response;

            if (isCurrentlyLoved) {
                // Đang thích -> Gọi DELETE để xóa
                response = await fetch(url, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            } else {
                // Chưa thích -> Gọi POST để thêm
                response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
            }

            if (response.ok) {
                if (isCurrentlyLoved) toast.info("Đã xóa diễn viên khỏi danh sách yêu thích");
                else toast.success("Đã thêm diễn viên vào danh sách yêu thích!");

                // Nếu bạn có dùng React Query để lấy thông tin diễn viên, hãy invalidate ở đây
                // await queryClient.invalidateQueries({ queryKey: ['actor-detail'] });

                return true;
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

    return { toggleActorList, isLoading };
};

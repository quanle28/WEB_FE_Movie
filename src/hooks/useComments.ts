import { useState, useEffect, useCallback } from 'react';

export interface Comment {
    id: number;
    content: string;
    userFullName: string;
    userAvatar: string;
    createdAt: string;
    replies: Comment[];
}

export const useComments = (movieId: number | undefined) => {
    const [comments, setComments] = useState<Comment[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Lấy Token từ localStorage (giả sử bạn lưu key là 'accessToken')
    const getToken = () => localStorage.getItem('accessToken');

    const fetchComments = useCallback(async () => {
        if (!movieId) return;
        setIsLoading(true);
        try {
            const res = await fetch(`http://localhost:8080/movie/comments/${movieId}`);
            if (res.ok) {
                const data = await res.json();
                setComments(data);
            }
        } catch (error) {
            console.error("Lỗi tải bình luận:", error);
        } finally {
            setIsLoading(false);
        }
    }, [movieId]);

    useEffect(() => {
        fetchComments();
    }, [fetchComments]);

    const submitComment = async (content: string, episodeId?: number, parentId?: number) => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Bạn cần đăng nhập để bình luận!");
            return false;
        }

        try {
            const res = await fetch(`http://localhost:8080/movie/comments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` // Gửi token lên server
                },
                body: JSON.stringify({
                    movieId,
                    episodeId,
                    parentId,
                    content
                })
            });

            if (res.ok) {
                await fetchComments(); // Tải lại danh sách sau khi gửi
                return true;
            } else {
                alert("Gửi thất bại!");
                return false;
            }
        } catch (error) {
            console.error("Lỗi gửi bình luận:", error);
            return false;
        }
    };

    return { comments, isLoading, submitComment };
};

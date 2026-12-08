import React, {useState} from 'react';
import {Comment, useComments} from "../hooks/useComments.ts";

interface CommentSectionProps {
    movieId?: number;
    // episodeId?: number | undefined; // Nhận thêm episodeId từ WatchPage nếu cần
}

// 1. Component Form nhập liệu (Tách ra để dùng chung cho cả Comment chính và Reply)
interface CommentInputProps {
    onSubmit: (content: string) => Promise<boolean>;
    placeholder?: string;
    avatarUrl: string;
    autoFocus?: boolean;
    onCancel?: () => void; // Nút hủy cho phần reply
}

const CommentInput: React.FC<CommentInputProps> = ({ onSubmit, placeholder, avatarUrl, autoFocus, onCancel }) => {
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;

        setIsSubmitting(true);
        const success = await onSubmit(content);
        if (success) {
            setContent('');
            if (onCancel) onCancel(); // Đóng form reply nếu thành công
        }
        setIsSubmitting(false);
    };

    return (
        <form className="comment-section__form" onSubmit={handleSubmit} style={{ marginTop: onCancel ? '12px' : '0' }}>
            <img
                src={avatarUrl}
                alt="Avatar"
                className="comment-form__avatar"
                style={{ width: onCancel ? '32px' : '40px', height: onCancel ? '32px' : '40px' }} // Avatar nhỏ hơn xíu khi reply
            />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <textarea
                    className="comment-form__input"
                    placeholder={placeholder}
                    rows={onCancel ? 1 : 2}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    disabled={isSubmitting}
                    autoFocus={autoFocus}
                />
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="comment-form__submit"
                            style={{ background: 'transparent', border: '1px solid #4b5563', color: '#9ca3af' }}
                        >
                            Hủy
                        </button>
                    )}
                    <button type="submit" className="comment-form__submit" disabled={isSubmitting}>
                        {isSubmitting ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-paper-plane"></i>}
                        <span style={{ marginLeft: '6px' }}>{onCancel ? 'Trả lời' : 'Gửi'}</span>
                    </button>
                </div>
            </div>
        </form>
    );
};

export const CommentSection: React.FC<CommentSectionProps> = ({ movieId }) => {
    const { comments, submitComment } = useComments(movieId);
    const [replyingToId, setReplyingToId] = useState<number | null>(null);
    const [inputContent, setInputContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // const currentUserAvatar = "https://i.pravatar.cc/100?img=" + Math.floor(Math.random() * 70); // Ảnh đại diện mẫu ngẫu nhiên
    const currentUserAvatar = "data:image/jpeg;base64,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"

    // Hàm format ngày giờ (VD: 21:30 13/01/2026)
    const formatDateTime = (isoString: string) => {
        return new Date(isoString).toLocaleString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    // Hàm xử lý khi gửi comment chính
    const handleMainSubmit = async (content: string) => {
        return await submitComment(content, undefined, undefined);
    };

    // Component đệ quy hiển thị bình luận
    const CommentItem = ({ data }: { data: Comment }) => {
        const isReplying = replyingToId === data.id;

        const handleReplySubmit = async (content: string) => {
            // Gọi API với parentId là ID của comment đang được trả lời
            return await submitComment(content, undefined, data.id);
        };

        return (
            <div className="comment-item" style={{ marginBottom: '16px', display: 'flex', gap: '12px' }}>
                <img
                    src={data.userAvatar || "https://i.pravatar.cc/100?img=3"}
                    alt="User"
                    style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                    <div style={{ background: 'none', border: '1px solid #3d404f', padding: '10px 14px', borderRadius: '12px' }}>
                        <h4 style={{ margin: '0 0 4px', fontSize: '14px', color: '#fff', fontWeight: 'bold' }}>
                            {data.userFullName}
                        </h4>
                        <p style={{ margin: 0, fontSize: '14px', color: '#cbd5e1', lineHeight: '1.4' }}>
                            {data.content}
                        </p>
                    </div>

                    {/* Action bar: Ngày giờ + Nút Trả lời */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '6px', marginLeft: '4px' }}>
                        <span style={{ fontSize: '12px', color: '#9ca3af' }}>
                            {formatDateTime(data.createdAt)} {/* Đã thêm giờ */}
                        </span>

                        <button
                            onClick={() => setReplyingToId(data.id)}
                            style={{
                                background: 'none', border: 'none',
                                color: '#cbd5e1', fontSize: '12px', fontWeight: '600',
                                cursor: 'pointer', padding: 0
                            }}
                            className="hover:text-blue-500" // Nếu bạn dùng tailwind, hoặc css thường
                        >
                            Trả lời
                        </button>
                    </div>

                    {/* Form Trả lời (Chỉ hiện khi đang reply comment này) */}
                    {isReplying && (
                        <div className="reply-form-container" style={{ marginTop: '8px' }}>
                            <CommentInput
                                onSubmit={handleReplySubmit}
                                avatarUrl={currentUserAvatar}
                                placeholder={`Trả lời ${data.userFullName}...`}
                                autoFocus={true}
                                onCancel={() => setReplyingToId(null)}
                            />
                        </div>
                    )}

                    {/* Hiển thị replies (Đệ quy) */}
                    {data.replies && data.replies.length > 0 && (
                        <div className="replies-list" style={{ marginTop: '16px', paddingLeft: '16px', borderLeft: '2px solid #3e4150' }}>
                            {data.replies.map(reply => (
                                <CommentItem key={reply.id} data={reply} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <section className="comment-section">
            <h3 className="section-title">Bình luận ({comments.length})</h3>

            {/* 1. TABS (Thẻ) */}
            <div className="comment-section__tabs">
                <button className="comment-tab comment-tab--active">Bình luận</button>
                {/*<button className="comment-tab">Đánh giá</button>*/}
            </div>

            <CommentInput
                onSubmit={handleMainSubmit}
                avatarUrl={currentUserAvatar}
                placeholder="Viết bình luận của bạn..."
            />

            {/*/!* 2. FORM (Cấu trúc [Avatar] [Input] [Button]) *!/*/}
            {/*<form className="comment-section__form" onSubmit={handleSubmit}>*/}
            {/*    <img*/}
            {/*        src={currentUserAvatar}*/}
            {/*        alt="Avatar"*/}
            {/*        className="comment-form__avatar"*/}
            {/*    />*/}

            {/*    <textarea*/}
            {/*        className="comment-form__input"*/}
            {/*        placeholder="Viết bình luận..."*/}
            {/*        rows={2} // Đặt số hàng ban đầu*/}
            {/*        value={inputContent}*/}
            {/*        onChange={(e) => setInputContent(e.target.value)}*/}
            {/*        disabled={isSubmitting}*/}
            {/*    />*/}

            {/*    <button type="submit" className="comment-form__submit" disabled={isSubmitting}>*/}
            {/*        {isSubmitting ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-paper-plane"></i>}*/}
            {/*        <span style={{marginLeft: '6px'}}>Gửi</span>*/}
            {/*    </button>*/}
            {/*</form>*/}

            {/* 3. DANH SÁCH (Phần "chưa có bình luận") */}
            <div className="comment-section__list" style={{ marginTop: '30px' }}>
                {comments.length === 0 ? (
                    <div className="comment-empty">
                        <i className="fa-regular fa-comment-dots"></i>
                        Chưa có bình luận nào
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {comments.map(c => (
                            <CommentItem key={c.id} data={c} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

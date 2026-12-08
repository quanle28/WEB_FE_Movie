import React, { useState } from 'react';
import { useAdminComments } from '../../hooks/useAdminComments';
import {AdminSidebar} from "./AdminSidebar.tsx";

export const CommentsPage: React.FC = () => {
    const { comments, isLoading, toggleMutation, deleteMutation } = useAdminComments();
    const [searchTerm, setSearchTerm] = useState('');

    // Lọc client-side đơn giản
    const filteredComments = comments.filter(c =>
        c.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.userFullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.movieTitle.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleToggle = (id: number) => {
        toggleMutation.mutate(id);
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Bạn có chắc muốn xóa vĩnh viễn bình luận này?')) {
            deleteMutation.mutate(id);
        }
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <main className="admin-content">
                <header className="admin-header">
                    <h1>Quản lý bình luận</h1>
                </header>

                <div className="admin-toolbar">
                    <div className="search-box">
                        <i className="fa-solid fa-search"></i>
                        <input
                            type="text"
                            placeholder="Tìm nội dung, người dùng, phim..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="stats">Tổng: <strong>{filteredComments.length}</strong> bình luận</div>
                </div>

                {isLoading ? (
                    <div className="p-5 text-center">Đang tải...</div>
                ) : (
                    <div className="table-container">
                        <table className="admin-table">
                            <thead>
                            <tr>
                                <th>Người dùng</th>
                                <th>Nội dung</th>
                                <th>Phim / Tập</th>
                                <th>Thời gian</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
                            </tr>
                            </thead>
                            <tbody>
                            {filteredComments.map(comment => (
                                <tr key={comment.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            {/* 👇 HIỂN THỊ AVATAR */}
                                            <img
                                                src={comment.userAvatar || "https://i.pravatar.cc/100?img=3"}
                                                alt="Avatar"
                                                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                                            />
                                            <div>
                                                <div className="table-title">{comment.userFullName}</div>
                                                <div className="table-sub">{comment.userEmail}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ maxWidth: '300px' }}>
                                        <div className="table-title" style={{ fontSize: '14px', fontWeight: 400 }}>
                                            {comment.content}
                                        </div>
                                        {comment.isSpoiler && <span className="badge-status banned" style={{fontSize: '10px'}}>Spoiler</span>}
                                    </td>
                                    <td>
                                        <div className="table-title">{comment.movieTitle}</div>
                                        {comment.episodeTitle && <div className="table-sub">{comment.episodeTitle}</div>}
                                    </td>
                                    <td>{new Date(comment.createdAt).toLocaleDateString('vi-VN')}</td>
                                    <td>
                                        {comment.isApproved ? (
                                            <span className="badge-status active">Hiển thị</span>
                                        ) : (
                                            <span className="badge-status banned">Đã ẩn</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            {/* Nút Khóa / Mở khóa */}
                                            <button
                                                className="btn-icon edit"
                                                onClick={() => handleToggle(comment.id)}
                                                title={comment.isApproved ? "Chặn bình luận" : "Duyệt bình luận"}
                                            >
                                                {comment.isApproved ? <i className="fa-solid fa-eye-slash"></i> : <i className="fa-solid fa-eye"></i>}
                                            </button>

                                            {/* Nút Xóa */}
                                            <button
                                                className="btn-icon delete"
                                                onClick={() => handleDelete(comment.id)}
                                                title="Xóa vĩnh viễn"
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        {filteredComments.length === 0 && <div className="p-5 text-center text-gray">Không tìm thấy bình luận nào.</div>}
                    </div>
                )}
            </main>
        </div>
    );
};

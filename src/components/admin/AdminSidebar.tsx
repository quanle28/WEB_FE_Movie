import React from 'react';
import {Link, useLocation} from 'react-router-dom';

export const AdminSidebar: React.FC = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path ? 'active' : '';

    return (
        <aside className="admin-sidebar">
            <div className="admin-logo">
                <h2>QTQPhim<span>Admin</span></h2>
            </div>
            <nav className="admin-nav">
                <Link to="/admin" className={isActive('/admin')}>
                    <i className="fa-solid fa-film"></i> Quản lý Phim
                </Link>
                <Link to="/admin/users" className={isActive('/admin/users')}>
                    <i className="fa-solid fa-users"></i> Người dùng
                </Link>
                <Link to="/admin/comments" className={isActive('/admin/comments')}>
                    <i className="fa-solid fa-comments"></i> Bình luận
                </Link>
                <Link to="/admin/stats" className={isActive('/admin/stats')}>
                    <i className="fa-solid fa-chart-line"></i> Thống kê
                </Link>
                <Link to="/"><i className="fa-solid fa-arrow-left"></i> Về trang chủ</Link>
            </nav>
        </aside>
    );
};

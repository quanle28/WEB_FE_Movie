import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MOCK_USER } from '../data/mockData'; // Lấy thông tin user

export const UserSidebar: React.FC = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    return (
        <aside className="user-sidebar">
            <h2 className="user-sidebar__title">Quản lý tài khoản</h2>

            <nav className="user-sidebar__nav">
                <Link to="/user/favorite" className={`user-link ${isActive('/user/favorite') ? 'active' : ''}`}>
                    <i className="fa-solid fa-heart"></i> Yêu thích
                </Link>
                <Link to="/user/history" className={`user-link ${isActive('/user/history') ? 'active' : ''}`}>
                    <i className="fa-solid fa-clock-rotate-left"></i> Lịch sử xem
                </Link>
                {/*<Link to="/user/history" className={`user-link ${isActive('/user/history') ? 'active' : ''}`}>*/}
                {/*    <i className="fa-solid fa-clock-rotate-left"></i> Xem tiếp*/}
                {/*</Link>*/}
                {/*<Link to="/user/notify" className={`user-link ${isActive('/user/notify') ? 'active' : ''}`}>*/}
                {/*    <i className="fa-solid fa-bell"></i> Thông báo*/}
                {/*</Link>*/}
                <Link to="/user/profile" className={`user-link ${isActive('/user/profile') ? 'active' : ''}`}>
                    <i className="fa-solid fa-user"></i> Tài khoản
                </Link>
            </nav>

            <div className="user-sidebar__footer">
                <img src={MOCK_USER.avatar} alt={MOCK_USER.name} className="user-avatar" />
                <div className="user-info">
                    <div className="user-name">
                        Tài khoản của bạn {MOCK_USER.isVip && <i className="fa-solid fa-infinity"></i>}
                    </div>
                    <div className="user-email">*********@gmail.com</div>
                </div>
            </div>
        </aside>
    );
};

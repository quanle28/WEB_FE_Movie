import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { toast } from 'react-toastify';

export const AdminRoute: React.FC = () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    // Kiểm tra login
    if (!token) {
        toast.warning("Vui lòng đăng nhập tài khoản quản trị!");
        return <Navigate to="/" replace />;
    }

    if (role !== 'admin') {
        toast.error("Bạn không có quyền truy cập trang quản trị!");
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

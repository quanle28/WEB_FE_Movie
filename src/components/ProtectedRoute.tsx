import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { toast } from 'react-toastify';

export const ProtectedRoute: React.FC = () => {
    const token = localStorage.getItem('token');

    if (!token) {
        // Nếu chưa đăng nhập, thông báo và đẩy về trang chủ
        toast.warning("Bạn cần đăng nhập để truy cập trang này!");
        return <Navigate to="/" replace />;
    }

    // Nếu có token, cho phép đi tiếp vào các Route con (Outlet)
    return <Outlet />;
};

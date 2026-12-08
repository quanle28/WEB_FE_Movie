import React, { useEffect, useState } from 'react';
import {toast} from "react-toastify";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

export const ChangePasswordModal: React.FC<Props> = ({ isOpen, onClose }) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // // Reset form khi mở modal
    useEffect(() => {
        if (isOpen) {
            setCurrentPassword('');
            setPassword('');
            setConfirmPassword('');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Mật khẩu xác nhận không khớp!");
            return;
        }

        try {
            const token = localStorage.getItem("token");
            const response = await fetch("http://localhost:8080/user/change-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    currentPassword: currentPassword,
                    newPassword: password,
                    confirmPassword: confirmPassword
                })
            });

            if (response.ok) {
                toast.success("Đổi mật khẩu thành công!");
                onClose();
            } else {
                // Xử lý lỗi từ backend trả về (vd: Sai mật khẩu cũ)
                const errorData = await response.json();
                toast.error(errorData.message || "Đổi mật khẩu thất bại");
            }
        } catch (error) {
            toast.error("Mật khẩu cũ không chính xác");
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <h3 className="modal-header">Đặt mật khẩu mới</h3>

                <form className="modal-body" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Mật khẩu hiện tại</label>
                        <input
                            type="password"
                            className="modal-input"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Mật khẩu mới</label>
                        <input
                            type="password"
                            className="modal-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Xác nhận mật khẩu mới</label>
                        <input
                            type="password"
                            className="modal-input"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="submit" className="btn-submit">Đặt mật khẩu</button>
                        <button type="button" className="btn-close" onClick={onClose}>Đóng</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

import React, {useEffect, useState} from 'react';
import { UserSidebar } from '../components/UserSidebar';
import { MOCK_USER } from '../data/mockData';
import {ChangePasswordModal} from "../components/ChangePasswordModal.tsx";
import {toast} from "react-toastify";

interface UserProfile {
    id: number;
    username: string;
    email: string;
    fullName: string;
    avatarUrl: string;
    phone: string;
    role: string;
    dateOfBirth: number[]; // [2004, 2, 8]
    gender?: string; // Backend trong ảnh chưa thấy trường này, nhưng UI có thì cứ thêm vào để xử lý
}

export const ProfilePage: React.FC = () => {
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

    const [user, setUser] = useState<UserProfile | null>(null);

    const [formData, setFormData] = useState({
        fullName: '',
        gender: '',
        avatarUrl: ''
    });

    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);

    // 2. Hàm lấy thông tin User (GET)
    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem("token");
            if (!token) return;

            try {
                const response = await fetch("http://localhost:8080/user/profile", {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const data: UserProfile = await response.json(); // API trả về object user trực tiếp
                    setUser(data);

                    // Đổ dữ liệu vào form
                    setFormData({
                        fullName: data.fullName || '',
                        gender: data.gender || '', // Nếu backend chưa có gender thì default
                        avatarUrl: data.avatarUrl || "https://i.pravatar.cc/150?img=3"
                    });
                } else {
                    toast.error("Không thể tải thông tin tài khoản");
                }
            } catch (error) {
                console.error("Lỗi:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // 3. Hàm xử lý khi thay đổi input
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // 4. Hàm cập nhật thông tin (PUT)
    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) return;

        setIsUpdating(true);
        try {
            // Chuẩn bị payload gửi lên
            const payload = {
                fullName: formData.fullName,
                gender: formData.gender,
                avatarUrl: formData.avatarUrl
            };

            const response = await fetch("http://localhost:8080/user/update", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                const updatedUser = await response.json();
                setUser(prevUser => ({
                    ...prevUser!,       // Giữ lại toàn bộ thông tin cũ (bao gồm email, id, role...)
                    ...updatedUser      // Ghi đè những thông tin mới cập nhật (fullName, gender, avatar...)
                }));
                toast.success("Cập nhật thông tin thành công!");


                // Cập nhật lại localStorage nếu cần thiết (ví dụ tên hiển thị ở Header lấy từ đây)
                localStorage.setItem('username', updatedUser.username);

                // Nếu muốn Header cập nhật ngay lập tức, có thể reload (cách đơn giản nhất)
                // window.location.reload();

            } else {
                toast.error("Cập nhật thất bại. Vui lòng thử lại.");
            }
        } catch (error) {
            console.error("Update error:", error);
            toast.error("Lỗi kết nối server");
        } finally {
            setIsUpdating(false);
        }
    };

    const handleRandomAvatar = () => {
        const randomId = Math.floor(Math.random() * 70) + 1;
        const newAvatar = `https://i.pravatar.cc/300?img=${randomId}`;
        setFormData(prev => ({ ...prev, avatarUrl: newAvatar }));
    };

    if (isLoading) {
        return <div style={{color: 'white', padding: 20}}>Đang tải thông tin...</div>;
    }

    return (
        <div className="user-page-layout">
            {/* Cột trái: Sidebar (Dùng lại) */}
            <UserSidebar user={user} />

            {/* Cột phải: Nội dung form */}
            <main className="user-page-content">
                <h1 className="page-title">Tài khoản</h1>
                <p className="page-subtitle">Cập nhật thông tin tài khoản</p>

                <div className="profile-container">
                    {/* Cột Form bên trái */}
                    <div className="profile-form-col">
                        <form className="profile-form" onSubmit={handleUpdate}>

                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    value={user?.email || ''}
                                    disabled
                                    className="input-disabled"
                                />
                            </div>

                            <div className="form-group">
                                <label>Tên hiển thị</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Giới tính</label>
                                <div className="radio-group">
                                    <label className="radio-item">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="male"
                                            checked={formData.gender === 'male'}
                                            onChange={handleChange}
                                        />
                                        <span>Nam</span>
                                    </label>
                                    <label className="radio-item">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="female"
                                            checked={formData.gender === 'female'}
                                            onChange={handleChange}
                                        />
                                        <span>Nữ</span>
                                    </label>
                                    <label className="radio-item">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="other"
                                            checked={formData.gender === 'other'}
                                            onChange={handleChange}
                                        />
                                        <span>Không xác định</span>
                                    </label>
                                </div>
                            </div>

                            <button type="submit" className="btn-update">Cập nhật</button>
                        </form>

                        <div className="password-link">
                            Đặt mật khẩu, nhấn vào <span
                            onClick={(e) => {
                                e.preventDefault();
                                setIsPasswordModalOpen(true);
                            }}
                        >đây</span>
                        </div>
                    </div>

                    {/* Cột Avatar bên phải */}
                    <div className="profile-avatar-col">
                        <div className="avatar-wrapper">
                            <img
                                src={formData.avatarUrl || "https://i.pravatar.cc/150?img=3"}
                                alt="Avatar"
                            />
                        </div>
                        <button
                            type="button" // Quan trọng: type button để không kích hoạt submit form
                            className="btn-change-avatar"
                            onClick={handleRandomAvatar}
                        >
                            <i className="fa-solid fa-grip"></i> Ảnh có sẵn
                        </button>
                    </div>
                </div>
            </main>

            <ChangePasswordModal
                isOpen={isPasswordModalOpen}
                onClose={() => setIsPasswordModalOpen(false)}
            />
        </div>
    );
};

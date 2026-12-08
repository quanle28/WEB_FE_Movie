import React from 'react';
import LogoMovie from "../assets/LOGOOO.svg"; // Đảm bảo đường dẫn logo đúng

export const LoadingScreen: React.FC = () => {
    return (
        <div className="loading-screen">
            <div className="loading-content">
                <img src={LogoMovie} alt="QTQPhim Logo" className="loading-logo" />
                <div className="loading-text">
                    <p>Xem Phim Miễn Phí Cực Nhanh, Chất</p>
                    <p>Lượng Cao Và Cập Nhật Liên Tục</p>
                </div>
            </div>
        </div>
    );
};

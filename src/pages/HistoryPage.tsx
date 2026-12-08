import React, { useState } from 'react';
import { UserSidebar } from '../components/UserSidebar';
import { MovieGrid } from '../components/MovieGrid';
import { MOCK_WATCH_HISTORY, Movie } from '../data/mockData';
import { Link } from 'react-router-dom';
import {useWatchHistory} from "../hooks/useWatchHistory.ts";

export const HistoryPage: React.FC = () => {
    // State lưu danh sách lịch sử
    const { historyMovies, isLoading } = useWatchHistory();

    // // Hàm xóa 1 phim khỏi lịch sử
    // const handleRemoveItem = (id: number) => {
    //     if (window.confirm("Xóa phim này khỏi lịch sử xem?")) {
    //         setHistory(prev => prev.filter(m => m.id !== id));
    //     }
    // };
    //
    // // Hàm xóa TOÀN BỘ lịch sử
    // const handleClearAll = () => {
    //     if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử xem không?")) {
    //         setHistory([]);
    //     }
    // };

    return (
        <div className="user-page-layout">
            <UserSidebar />

            <main className="user-page-content">
                {/* Header: Tiêu đề + Nút Xóa tất cả */}
                <div className="page-header-flex">
                    <div>
                        <h1 className="page-title">Lịch sử xem</h1>
                        <p className="page-subtitle">Các bộ phim bạn đã xem gần đây</p>
                    </div>

                    {/*{history.length > 0 && (*/}
                    {/*    <button className="btn-clear-history" onClick={handleClearAll}>*/}
                    {/*        <i className="fa-solid fa-trash-can"></i> Xóa tất cả*/}
                    {/*    </button>*/}
                    {/*)}*/}
                </div>

                {/* Nội dung Grid */}
                <div className="favorite-grid-wrapper">
                    {isLoading ? (
                        <div style={{textAlign: 'center', marginTop: 20}}>
                            <i className="fa-solid fa-spinner fa-spin"></i> Đang tải...
                        </div>
                    ) : historyMovies.length > 0 ? (
                        <MovieGrid movies={historyMovies} />
                    ) : (
                        <div className="empty-state">
                            Bạn chưa xem bộ phim nào.
                        </div>
                    )}
                    {/*{history.length > 0 ? (*/}
                    {/*    <MovieGrid*/}
                    {/*        movies={history}*/}
                    {/*        onRemoveMovie={handleRemoveItem} // Tái sử dụng nút X để xóa lẻ*/}
                    {/*    />*/}
                    {/*) : (*/}
                    {/*    <div className="empty-state">*/}
                    {/*        <i className="fa-solid fa-clock-rotate-left" style={{fontSize: 40, marginBottom: 16}}></i>*/}
                    {/*        <p>Bạn chưa xem phim nào.</p>*/}
                    {/*        <Link to="/" className="btn-go-home">Khám phá ngay</Link>*/}
                    {/*    </div>*/}
                    {/*)}*/}
                </div>
            </main>
        </div>
    );
};

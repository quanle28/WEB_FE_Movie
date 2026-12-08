import React, { useState } from 'react';
import { UserSidebar } from '../components/UserSidebar';
import { MovieGrid } from '../components/MovieGrid';
import {ActorGrid} from "../components/ActorGrid.tsx";
import {useFavorites} from "../hooks/useFavorites.ts";

export const FavoritePage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'movie' | 'actor'>('movie');

    const {
        favoriteMovies,
        favoriteActors,
        isLoading,
        removeMovie,
        removeActor
    } = useFavorites();

    console.log("favoriteActors", favoriteActors);

    // Hàm xử lý xóa phim (Gọi API thông qua Hook)
    const handleRemoveMovie = (id: number) => {
        if (window.confirm("Bạn có chắc muốn xóa phim này khỏi yêu thích?")) {
            removeMovie(id);
        }
    };

    // Hàm xử lý xóa diễn viên
    const handleRemoveActor = (id: number) => {
        if (window.confirm("Xóa diễn viên này khỏi yêu thích?")) {
            removeActor(id);
        }
    };

    if (isLoading) {
        return (
            <div className="user-page-layout">
                <UserSidebar />
                <main className="user-page-content" style={{display:'flex', justifyContent:'center', alignItems:'center'}}>
                    <i className="fa-solid fa-spinner fa-spin" style={{fontSize: 24, color: 'white'}}></i>
                </main>
            </div>
        );
    }

    return (
        <div className="user-page-layout">
            {/* Cột trái */}
            <UserSidebar />

            {/* Cột phải */}
            <main className="user-page-content">
                <h1 className="page-title">Yêu thích</h1>

                {/* Tabs Phim / Diễn viên */}
                <div className="content-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'movie' ? 'active' : ''}`}
                        onClick={() => setActiveTab('movie')}
                    >
                        Phim ({favoriteMovies.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'actor' ? 'active' : ''}`}
                        onClick={() => setActiveTab('actor')}
                    >
                        Diễn viên ({favoriteActors.length})
                    </button>
                </div>

                {/* Nội dung Grid */}
                <div className="favorite-grid-wrapper">
                    {activeTab === 'movie' ? (
                        // --- TAB PHIM ---
                        favoriteMovies.length > 0 ? (
                            <MovieGrid
                                movies={favoriteMovies}
                                onRemoveMovie={handleRemoveMovie}
                            />
                        ) : <div className="empty-state">Chưa có phim yêu thích.</div>
                    ) : (
                        // --- TAB DIỄN VIÊN ---
                        favoriteActors.length > 0 ? (
                            <ActorGrid
                                actors={favoriteActors}
                                onRemoveActor={handleRemoveActor}
                            />
                        ) : <div className="empty-state">Chưa có diễn viên yêu thích.</div>
                    )}
                </div>
            </main>
        </div>
    );
};

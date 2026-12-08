import React, { useState, useEffect } from 'react';
import {useParams, useNavigate, useSearchParams} from 'react-router-dom';
import {WatchInfo} from "../components/WatchInfo.tsx";
import {EpisodeList} from "../components/EpisodeList.tsx";
import {CommentSection} from "../components/CommentSection.tsx";
import {WatchSidebar} from "../components/WatchSidebar.tsx";
import {useWatchHistory} from "../hooks/useWatchHistory.ts";
import {useMovieDetail} from "../hooks/useMovieDetail.ts";
import {increaseViewCount} from "../hooks/useMovies.ts";

export const WatchPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const { addToHistory } = useWatchHistory();
    const [searchParams, setSearchParams] = useSearchParams(); // Cần cả setSearchParams

    const { data: movie, isLoading, isError } = useMovieDetail(slug || "");

    useEffect(() => {
        if (movie && movie.id) {
            // Gọi API thêm vào lịch sử ngay khi trang load xong và có ID phim
            addToHistory(movie.id);

            const timer = setTimeout(() => {
                increaseViewCount(movie.id);
            }, 5000); // Ví dụ: Xem được 5 giây mới tính view (optional)

            return () => clearTimeout(timer);
        }
    }, [movie?.id]); // Chạy lại khi ID phim thay đổi

    // 👇 LOGIC MỚI: TỰ ĐỘNG ĐIỀN URL MẶC ĐỊNH NẾU THIẾU
    useEffect(() => {
        if (!movie) return;

        const currentVer = searchParams.get('ver');
        const currentEp = searchParams.get('ep');

        // Nếu URL chưa có tham số (người dùng mới vào link gốc)
        if (!currentVer) {
            if (movie.type === 'phim-le') {
                // Phim lẻ: chỉ cần ver=1
                setSearchParams({ ver: "1" }, { replace: true });
            } else {
                // Phim bộ: cần ver=1, ss=1, ep=1
                setSearchParams({ ver: "1", ss: "1", ep: "1" }, { replace: true });
            }
        }
        // Nếu phim bộ mà có ver nhưng thiếu ep (trường hợp hiếm), fallback về ep 1
        else if (movie.type === 'phim-bo' && !currentEp) {
            setSearchParams({ ver: "1", ss: "1", ep: "1" }, { replace: true });
        }

    }, [movie, searchParams, setSearchParams]);

    // Lấy ep từ URL, nếu không có thì mặc định là 1
    const currentEp = Number(searchParams.get('ep')) || 1;

    // Nút quay lại
    const handleBack = () => {
        navigate(-1); // Quay lại trang trước đó
    };

    if (!movie) {
        return <div>Đang tải...</div>; // Hoặc loading spinner
    }

    let currentVideoUrl = movie.videoUrl;
    let currentTitle = movie.title;
    let currentEpisodeId: undefined;

    if (movie.type === 'phim-bo' && movie.episodes && movie.episodes.length > 0) {

        // 1. Tìm tập dựa vào Title (Ví dụ: "Tập 1" -> Lấy số 1 để so sánh)
        let episodeData = movie.episodes.find(e => {
            // Regex này lấy tất cả các số trong chuỗi title
            const match = e.title.match(/(\d+)/);
            // Nếu tìm thấy số, ép kiểu về number và so sánh với currentEp
            return match ? parseInt(match[0]) === currentEp : false;
        });

        // 2. Fallback: Nếu không tìm thấy (hoặc title đặt linh tinh), dùng Index của mảng
        // (Cách này chỉ đúng nếu Backend đã sắp xếp danh sách tập theo thứ tự)
        if (!episodeData) {
            episodeData = movie.episodes[currentEp - 1];
        }

        if (episodeData) {
            currentVideoUrl = episodeData.videoUrl;
            currentTitle = `${movie.title} - ${episodeData.title}`;
        }
    }
    // if (movie.type === 'phim-bo' && movie.episodes) {
    //     const episodeData = movie.episodes[currentEp - 1];
    //     if (episodeData) {
    //         currentVideoUrl = episodeData.videoUrl;
    //         currentTitle = `${movie.title} - ${episodeData.title}`;
    //     }
    // }

    return (
        <div className="watch-page">
            <header className="watch-header">
                <button onClick={handleBack} className="watch-header__back-btn">
                    <i className="fa-solid fa-arrow-left"></i>
                </button>
                <h1 className="watch-header__title">
                    Xem phim {currentTitle}
                </h1>
            </header>

            <div className="watch-player">
                <iframe
                    key={currentVideoUrl}
                    src={currentVideoUrl}
                    title={movie.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            {/* 👇 2. THÊM LAYOUT 2 CỘT MỚI */}
            <div className="watch-content-layout">
                {/* Cột trái */}
                <main className="watch-main">
                    <WatchInfo movie={movie} />
                    <EpisodeList movie={movie} currentEp={currentEp}/>
                    <CommentSection movieId={movie.id}  />
                </main>

                {/* Cột phải (Sidebar) */}
                <aside className="watch-sidebar">
                    <WatchSidebar currentMovie={movie}/>
                </aside>
            </div>
        </div>
    );
};

// src/pages/Home.tsx
import React, {useEffect, useMemo, useState} from "react";
import { MovieStrip } from "../components/MovieStrip";

import {InterestSection} from "../components/InterestSection.tsx";
import {HomeLists} from "../components/HomeLists.tsx";
import {HomeCommunitySection} from "../components/HomeCommunitySection.tsx";
import {
    getGenreTitle,
} from "../data/mockData.ts";
import {Link} from "react-router-dom";
import {RecommendSection} from "../components/RecommendSection.tsx";
import {useMovies} from "../hooks/useMovies.ts";
import {LoadingScreen} from "../components/LoadingScreen.tsx";
import {useTrendingMovies} from "../hooks/useTrendingMovies.ts";
import {TrendingSection} from "../components/TrendingSection.tsx";
import {useRecommendMovies} from "../hooks/useRecommendMovies.ts";

export const Home: React.FC = () => {
    const { data: movies = [], isLoading: isApiLoading } = useMovies();
    console.log('movies in Home page:', movies);
    const token = localStorage.getItem('token');

    const { data: trendingMovies = [], isLoading } = useTrendingMovies();
    const { data: recommendMovies = [] } = useRecommendMovies();

    // 2. State quản lý thời gian chờ tối thiểu (mặc định là false - chưa đủ giờ)
    const [isMinTimeElapsed, setIsMinTimeElapsed] = useState(false);

    // 3. Effect đếm ngược thời gian (Ví dụ: 2 giây)
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsMinTimeElapsed(true); // Đánh dấu là đã đủ giờ
        }, 1000);

        return () => clearTimeout(timer); // Clear nếu component unmount
    }, []);

    const heroMovies = useMemo(() =>
        movies.slice(0, 5)
    , [movies]);

    const [activeMovie, setActiveMovie] = useState(0);

    // --- logic swipe trái/phải ---
    const [startX, setStartX] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false); // 👈 thêm dòng này

    // Giả lập hàm lấy phim gợi ý dựa trên lịch sử xem, phim yêu thích, diễn viên yêu thích
    // useEffect(() => {
    //     if (!movies || movies.length === 0) return;
    //
    //     const recs = getRecommendedMovies(
    //         movies,
    //         MOCK_WATCH_HISTORY,
    //         MOCK_FAVORITES_LIST,
    //         MOCK_FAVORITE_ACTORS,
    //         10 // Lấy 10 phim gợi ý
    //     );
    //     setRecommendedMovies(recs);
    // }, [movies]);

    const goNext = () => {
        setActiveMovie((prev) => (prev + 1) % heroMovies.length);
    };

    const goPrev = () => {
        setActiveMovie((prev) =>
            prev - 1 < 0 ? heroMovies.length - 1 : prev - 1
        );
    };

    // mouse
    const handleMouseDown = (e: React.MouseEvent<HTMLElement>) => {
        setStartX(e.clientX);
        setIsDragging(true);          // 👈 bắt đầu kéo => đổi cursor
    };

    const handleMouseUp = (e: React.MouseEvent<HTMLElement>) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        const threshold = 80; // kéo > 80px mới tính là đổi trang

        if (dx > threshold) {
            // kéo sang phải => xem phim trước
            goPrev();
        } else if (dx < -threshold) {
            // kéo sang trái => xem phim sau
            goNext();
        }
        setStartX(null);
        setIsDragging(false);         // 👈 thả chuột => về bình thường
    };

    // touch (mobile)
    const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
        setStartX(e.touches[0].clientX);
    };

    const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        const threshold = 80;

        if (dx > threshold) {
            goPrev();
        } else if (dx < -threshold) {
            goNext();
        }
        setStartX(null);
    };

    // Hiển thị Loading khi: API đang tải HOẶC Chưa đủ thời gian chờ
    const shouldShowLoading = isApiLoading || !isMinTimeElapsed;

    if (shouldShowLoading) {
        return <LoadingScreen/>;
    }

    // Nếu tải xong nhưng không có phim nào
    if (heroMovies.length === 0) {
        return <div style={{ padding: 50, color: '#fff', textAlign: 'center'}}>Không có dữ liệu phim.</div>;
    }

    const movie = heroMovies[activeMovie];
    const thumbs = heroMovies.map(m => m.poster);

    return (
        <>
            <main className="home">
                <section
                    key={activeMovie}                             // thêm key
                    className={`hero ${isDragging ? "hero--dragging" : ""}`}  // thêm class
                    style={{ backgroundImage: `url(${movie.poster})` }}
                    onMouseDown={handleMouseDown}
                    onMouseUp={handleMouseUp}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <div className="hero__overlay" />

                    <div className="hero__content">
                        <h1 className="hero__title">{movie.title}</h1>
                        <p className="hero__subtitle">{movie.subTitle}</p>

                        <div className="hero__meta">
                            <div className="hero__badge hero__badge--imdb">
                                <span>IMDb</span>
                                <strong>{movie.imdb}</strong>
                            </div>
                            <div className="hero__badge hero__badge--rate">{movie.rate}</div>
                            <div className="hero__badge hero__badge--year">{movie.year}</div>
                            <div className="hero__badge hero__badge--duration">{movie.duration}</div>
                        </div>

                        <div className="hero__tags">
                            {movie.genres.map((slug) => (
                                <span key={slug} className="hero__tag">
                                    {getGenreTitle(slug)}
                                </span>
                            ))}
                        </div>

                        <p className="hero__description">{movie.description}</p>

                        <div className="hero__actions">
                            <Link to={`/xem-phim/${movie.slug}`}>
                                <button className="hero__btn hero__btn--primary">
                                    <i className="fa-solid fa-play" />
                                </button>
                            </Link>

                            <button className="hero__btn hero__btn--circle">
                                <i className="fa-regular fa-heart" />
                            </button>
                            <button className="hero__btn hero__btn--circle">
                                <i className="fa-solid fa-circle-info" />
                            </button>
                        </div>
                    </div>

                    {/* strip vẫn dùng chung state activeMovie */}
                    <MovieStrip
                        thumbs={thumbs}
                        activeIndex={activeMovie}
                        onSelect={setActiveMovie}
                    />
                </section>
            </main>

        <TrendingSection movies={trendingMovies} />

        {/*{token ? (*/}
            <RecommendSection movies={recommendMovies} />
        {/*// ) : null}*/}

        <InterestSection />

        <div className="showcase-wrapper-home">
            <HomeLists movies={movies}/>
        </div>
        <div className="home-community-home-wrapper">
            <HomeCommunitySection />
        </div>
    </>
    );
};

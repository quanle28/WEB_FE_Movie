import React, { useState } from 'react';
import { Movie } from '../data/mockData';
import { MovieCard } from './MovieCard';

type Props = {
    movies: Movie[];
};

export const TrendingSection: React.FC<Props> = ({ movies }) => {
    // --- CẤU HÌNH RIÊNG CHO TRENDING ---
    const ITEMS_VISIBLE = 5; // Ví dụ: Trending hiện to hơn, chỉ 5 phim
    const ITEMS_TO_SCROLL = 5; // Trượt 1 phát hết luôn trang

    const [currentIndex, setCurrentIndex] = useState(0);

    if (!movies || movies.length === 0) return null;

    const totalItems = movies.length;
    const maxIndex = Math.max(0, totalItems - ITEMS_VISIBLE);

    // --- HANDLERS ---
    const handleNext = () => {
        setCurrentIndex(prev => {
            if (prev >= maxIndex) return 0;
            return Math.min(prev + ITEMS_TO_SCROLL, maxIndex);
        });
    };

    const handlePrev = () => {
        setCurrentIndex(prev => {
            if (prev === 0) return maxIndex;
            return Math.max(0, prev - ITEMS_TO_SCROLL);
        });
    };

    const translatePercentage = (100 / ITEMS_VISIBLE) * currentIndex;

    const trackStyle = {
        transform: `translateX(-${translatePercentage}%)`,
        transition: 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)'
    };

    const showArrows = totalItems > ITEMS_VISIBLE;

    return (
        <section className="trending-section">
            <div className="trending-header">
                {/* Icon Lửa và Tiêu đề riêng */}
                <h2 className="trending-title">
                    <span className="trending-icon">
                        <i className="fa-solid fa-fire-flame-curved"></i>
                    </span>
                    Top Thịnh Hành
                </h2>
                <div className="trending-line"></div> {/* Đường gạch trang trí */}
            </div>

            <div className="trending-slider-wrapper">
                {showArrows && (
                    <button className="trending-arrow trending-arrow--left" onClick={handlePrev}>
                        <i className="fa-solid fa-chevron-left"></i>
                    </button>
                )}

                <div className="trending-slider-viewport">
                    <div className="trending-slider-track" style={trackStyle}>
                        {movies.map((movie, index) => (
                            <div className="trending-slider-item" key={movie.id}>
                                {/* Truyền thêm tham số để MovieCard biết đây là trending (nếu cần hiển thị số 1, 2, 3) */}
                                <MovieCard
                                    {...movie}
                                    rank={index + 1}
                                    onMouseEnter={() => {}}
                                    onMouseLeave={() => {}}
                                    // Ví dụ: Bạn có thể thêm prop `rank={index + 1}` vào MovieCard để hiện top 1, 2, 3
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {showArrows && (
                    <button className="trending-arrow trending-arrow--right" onClick={handleNext}>
                        <i className="fa-solid fa-chevron-right"></i>
                    </button>
                )}
            </div>
        </section>
    );
};

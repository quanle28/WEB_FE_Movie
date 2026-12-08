import React, { useState } from 'react';
import { Movie } from '../data/mockData';
import { MovieCard } from './MovieCard';

type Props = {
    movies: Movie[];
};

export const RecommendSection: React.FC<Props> = ({ movies }) => {
    // --- CẤU HÌNH ---
    const ITEMS_VISIBLE = 6; // Số phim hiển thị cùng lúc
    const ITEMS_TO_SCROLL = 3; // Số phim trượt mỗi lần bấm

    const [currentIndex, setCurrentIndex] = useState(0);

    if (movies.length === 0) return null;

    const totalItems = movies.length;
    // Tính chỉ số tối đa có thể trượt tới để không bị khoảng trắng
    // Ví dụ: 10 phim, hiện 6. Max index là 4 (để hiển thị từ 4 đến 9)
    const maxIndex = Math.max(0, totalItems - ITEMS_VISIBLE);

    // --- HANDLERS ---
    const handleNext = () => {
        setCurrentIndex(prev => {
            // Nếu đang ở vị trí cuối cùng rồi -> Quay về đầu
            if (prev >= maxIndex) {
                return 0;
            }

            // Tính vị trí tiếp theo
            const nextIndex = prev + ITEMS_TO_SCROLL;

            // Nếu vị trí tiếp theo vượt quá giới hạn -> Chốt ở maxIndex (để lấp đầy màn hình)
            return Math.min(nextIndex, maxIndex);
        });
    };

    const handlePrev = () => {
        setCurrentIndex(prev => {
            // Nếu đang ở đầu -> Quay về cuối (maxIndex)
            if (prev === 0) {
                return maxIndex;
            }

            // Lùi lại bình thường
            const prevIndex = prev - ITEMS_TO_SCROLL;

            // Không cho nhỏ hơn 0
            return Math.max(0, prevIndex);
        });
    };

    // Tính toán % dịch chuyển
    // Mỗi item chiếm (100 / ITEMS_VISIBLE)% chiều rộng
    const translatePercentage = (100 / ITEMS_VISIBLE) * currentIndex;

    const trackStyle = {
        transform: `translateX(-${translatePercentage}%)`,
        // Thêm transition để mượt mà
        transition: 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)'
    };

    // Nếu ít phim hơn số lượng hiển thị thì không cần nút bấm
    const showArrows = totalItems > ITEMS_VISIBLE;

    return (
        <section className="recommend-section">
            <div className="recommend-header">
                <h2 className="recommend-title">
                    <i className="fa-solid fa-video"></i> Gợi ý dành riêng cho bạn
                </h2>
                {/*<p className="recommend-subtitle">Dựa trên sở thích và lịch sử xem của bạn</p>*/}
            </div>

            <div className="recommend-slider-wrapper">
                {showArrows && (
                    <button
                        className="recommend-arrow recommend-arrow--left"
                        onClick={handlePrev}
                    >
                        <i className="fa-solid fa-chevron-left"></i>
                    </button>
                )}

                <div className="recommend-slider-viewport">
                    <div className="recommend-slider-track" style={trackStyle}>
                        {movies.map((movie) => (
                            <div className="recommend-slider-item" key={movie.id}>
                                <MovieCard
                                    {...movie}
                                    onMouseEnter={() => {}}
                                    onMouseLeave={() => {}}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {showArrows && (
                    <button
                        className="recommend-arrow recommend-arrow--right"
                        onClick={handleNext}
                    >
                        <i className="fa-solid fa-chevron-right"></i>
                    </button>
                )}
            </div>
        </section>
    );
};

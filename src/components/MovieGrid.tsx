import React, {useEffect, useMemo, useRef, useState} from "react";
import { MovieCard } from "./MovieCard";
import {MoviePreview} from "./MoviePreview.tsx";
import {Movie} from "../data/mockData.ts";

type MovieGridProps = {
    movies: Movie[];
    onRemoveMovie?: (id: number) => void;
};

const HOVER_DELAY = 500;

export const MovieGrid: React.FC<MovieGridProps> = ({ movies, onRemoveMovie }) => {
    // const [hoveredMovie, setHoveredMovie] = useState<Movie | null>(null);
    const [hoveredMovieId, setHoveredMovieId] = useState<number | null>(null);
    const [previewPosition, setPreviewPosition] = useState({
        left: 0,
        top: 0,
    });
    const previewTimer = useRef<number | null>(null);
    const gridRef = useRef<HTMLDivElement>(null); // Ref cho MovieGrid
    const PREVIEW_WIDTH = 450; // Chiều rộng cố định của preview popup
    const PREVIEW_HEIGHT = 350; // Chiều cao cố định của preview popup (ước lượng)
    const MIN_TOP_POSITION = 84;

    const activeMovie = useMemo(() => {
        return movies.find(m => m.id === hoveredMovieId) || null;
    }, [movies, hoveredMovieId]);

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>, movie: Movie) => {
        // Xóa timer cũ (nếu có) để tránh xung đột
        if (previewTimer.current) {
            clearTimeout(previewTimer.current);
            previewTimer.current = null;
        }

        // QUAN TRỌNG: Lưu lại element thẻ phim vào biến
        // Vì biến 'e' sẽ bị mất trong setTimeout
        const targetCard = e.currentTarget;

        // Bắt đầu đếm ngược
        previewTimer.current = setTimeout(() => {
            // --- TOÀN BỘ LOGIC TÍNH TOÁN CHUYỂN VÀO TRONG NÀY ---

            const cardRect = targetCard.getBoundingClientRect(); // Dùng targetCard thay vì e.currentTarget
            const gridRect = gridRef.current?.getBoundingClientRect();

            if (!gridRect) return;

            // setHoveredMovie(movie); // Lúc này mới hiện popup
            setHoveredMovieId(movie.id);

            let newLeft = cardRect.left + (cardRect.width / 2) - (PREVIEW_WIDTH / 2);
            let newTop = cardRect.top + (cardRect.height / 2) - (PREVIEW_HEIGHT / 2) - 90;

            if (newLeft < gridRect.left) {
                newLeft = gridRect.left + 10;
            } else if (newLeft + PREVIEW_WIDTH > gridRect.right) {
                newLeft = gridRect.right - PREVIEW_WIDTH - 10;
            }

            if (newTop < MIN_TOP_POSITION) {
                newTop = MIN_TOP_POSITION;
            }

            if (newTop + PREVIEW_HEIGHT > window.innerHeight) {
                newTop = window.innerHeight - PREVIEW_HEIGHT - 10;
            }

            setPreviewPosition({
                left: newLeft,
                top: newTop,
            });
            // --- HẾT LOGIC TÍNH TOÁN ---

        }, HOVER_DELAY) as unknown as number; // Chờ 500ms
    };

    // 👇 3. SỬA LẠI HÀM NÀY
    const handleMouseLeave = () => {
        // QUAN TRỌNG: Nếu chuột rời đi TRƯỚC 500ms -> Hủy ngay lệnh hiện popup
        if (previewTimer.current) {
            clearTimeout(previewTimer.current);
            previewTimer.current = null;
        }

        // Đóng popup (có thể delay nhỏ 200ms cho mượt hoặc đóng luôn)
        previewTimer.current = setTimeout(() => {
            // setHoveredMovie(null);
            setHoveredMovieId(null);
        }, 200) as unknown as number;
    };

    // Khi chuột di chuyển khỏi preview, xóa timer đóng
    const handlePreviewEnter = () => {
        if (previewTimer.current) {
            clearTimeout(previewTimer.current);
            previewTimer.current = null;
        }
    };

    // Xử lý khi cuộn trang hoặc resize cửa sổ
    useEffect(() => {
        const handleScrollOrResize = () => {
            // if (hoveredMovie) {
            //     setHoveredMovie(null);
            // }
            // 👇 5. CHECK ID
            if (hoveredMovieId !== null) {
                setHoveredMovieId(null);
            }
        };

        // Thêm { passive: true } để tối ưu hiệu suất cuộn
        window.addEventListener("scroll", handleScrollOrResize, { passive: true });
        window.addEventListener("resize", handleScrollOrResize);

        return () => {
            window.removeEventListener("scroll", handleScrollOrResize);
            window.removeEventListener("resize", handleScrollOrResize);
            if (previewTimer.current) {
                clearTimeout(previewTimer.current);
            }
        };
    }, [hoveredMovieId]);

    return (
        <div className="movie-grid" ref={gridRef}> {/* Gán ref cho grid */}
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    id={movie.id} // Truyền đủ các props
                    poster={movie.poster}
                    title={movie.title}
                    subTitle={movie.subTitle}
                    tags={movie.tags}
                    genres={movie.genres}
                    type={movie.type}
                    country={movie.country}
                    topics={movie.topics}
                    slug={movie.slug}
                    videoUrl={movie.videoUrl}
                    description={movie.description}
                    imdb={movie.imdb}
                    rate={movie.rate}
                    year={movie.year}
                    duration={movie.duration}
                    onMouseEnter={handleMouseEnter} // Truyền callback
                    onMouseLeave={handleMouseLeave} // Truyền callback
                    onRemove={onRemoveMovie}
                />
            ))}

            {/* Render MoviePreview nếu có phim đang được hover */}
            {activeMovie && (
                <MoviePreview
                    movie={activeMovie}
                    position={previewPosition}
                    onClose={handleMouseLeave}
                    onMouseEnter={handlePreviewEnter}
                />
            )}
        </div>
    );
};

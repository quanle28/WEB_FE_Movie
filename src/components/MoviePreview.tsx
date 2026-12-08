import React, {useEffect, useState} from "react";
import {Movie} from "../data/mockData.ts";
import {Link} from "react-router-dom";
import {useWatchList} from "../hooks/useAddToWatchlist.ts";

// Để MoviePreview nhận được toàn bộ dữ liệu của Movie
type MoviePreviewProps = {
    movie: Movie;
    // 👇 Bỏ 'transform' vì chúng ta không dùng nó nữa
    position: { left: number; top: number };
    onClose: () => void;
    onMouseEnter: () => void;
};

export const MoviePreview: React.FC<MoviePreviewProps> = ({
                                                              movie,
                                                              position,
                                                              onClose,
                                                              onMouseEnter,
                                                          }) => {
    const [isLoved, setIsLoved] = useState(movie.movieLove || false);

    // 👇 2. THÊM ĐOẠN NÀY ĐỂ ĐỒNG BỘ DỮ LIỆU
    useEffect(() => {
        // Mỗi khi movie.movieLove thay đổi (từ undefined -> true/false)
        // Ta cập nhật lại state isLoved
        setIsLoved(movie.movieLove || false);
    }, [movie.movieLove]);

    const { toggleWatchlist, isLoading } = useWatchList();

    const handleToggleLove = async () => {
        // Gọi API: truyền ID và trạng thái hiện tại
        const success = await toggleWatchlist(movie.id, isLoved);

        // Nếu API thành công thì mới đổi màu nút (để tránh lỗi giao diện nếu mạng lag)
        if (success) {
            setIsLoved(!isLoved); // Đảo ngược trạng thái: True -> False hoặc ngược lại
        }
    };

    if (!movie) return null;

    return (
        <div className="movie-preview"
             style={position}
             onMouseLeave={onClose}
             onMouseEnter={onMouseEnter}
        >
            {/* Hình ảnh/Video trong preview */}
            <div className="movie-preview__media">
                <img src={movie.poster} alt={movie.title} /> {/* Dùng poster tạm */}
                {/* Có thể thêm video player ở đây */}
            </div>

            <div className="movie-preview__content">
                <h3 className="movie-preview__title">{movie.title}</h3>
                <p className="movie-preview__subtitle">{movie.subtitle}</p>

                {/* Các nút hành động */}
                <div className="movie-preview__actions">
                    <Link to={`/xem-phim/${movie.slug}`}>
                        <button className="btn btn--primary">
                            <i className="fa-solid fa-play"></i> Xem ngay
                        </button>
                    </Link>
                    <button
                        className={`btn btn--secondary ${isLoved ? 'active-love' : ''}`} // Thêm class active-love nếu thích
                        onClick={handleToggleLove}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <i className="fa-solid fa-spinner fa-spin"></i>
                        ) : isLoved ? (
                            // Nếu đã thích: Tim đặc + Màu đỏ (xử lý bằng class hoặc inline style)
                            <i className="fa-solid fa-heart" style={{ color: '#e50914' }}></i>
                        ) : (
                            // Nếu chưa thích: Tim rỗng
                            <i className="fa-regular fa-heart"></i>
                        )}
                        <span style={{ marginLeft: 5 }}>
                            {isLoved ? "Đã thích" : "Thích"}
                        </span>
                    </button>
                    <button className="btn btn--secondary">
                        <i className="fa-solid fa-info"></i> Chi tiết
                    </button>
                </div>

                {/* Metadata (IMDB, năm, thời lượng) */}
                <div className="movie-preview__meta">
                    <span className="movie-preview__imdb">IMDB {movie.imdb}</span>{" "}
                    <span>{movie.year}</span> <span>{movie.duration}</span>
                </div>

                {/* Thể loại */}
                <div className="movie-preview__genres">
                    {movie.genres.map((genre, index) => (
                        <span key={index}>{genre.replace(/-/g, " ")}</span> // replace "-" to space
                    ))}
                </div>
            </div>
        </div>
    );
};

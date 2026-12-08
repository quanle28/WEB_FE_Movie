import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Movie, getGenreTitle } from "../data/mockData.ts";
import { useWatchList } from "../hooks/useAddToWatchlist.ts"; // Import hook của bạn

type ShowcasePreviewProps = {
    movie: Movie;
    style: React.CSSProperties; // Để nhận left, top, width từ cha
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

export const ShowcasePreview: React.FC<ShowcasePreviewProps> = ({
                                                                    movie,
                                                                    style,
                                                                    onMouseEnter,
                                                                    onMouseLeave,
                                                                }) => {
    // 1. State quản lý trạng thái yêu thích (Giống hệt MoviePreview)
    const [isLoved, setIsLoved] = useState(movie.movieLove || false);

    // 2. Hook API
    const { toggleWatchlist, isLoading } = useWatchList();

    // 3. Sync state khi movie thay đổi (khi hover sang phim khác)
    useEffect(() => {
        setIsLoved(movie.movieLove || false);
    }, [movie.movieLove]); // Quan trọng: reset state khi prop movie đổi

    // 4. Hàm xử lý click
    const handleToggleLove = async () => {
        const success = await toggleWatchlist(movie.id, isLoved);
        if (success) {
            setIsLoved(!isLoved);
        }
    };

    return (
        <div
            className="preview"
            style={style}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className="preview__poster">
                <img src={movie.poster} alt={movie.title} />
                <div className="preview__poster-fade" />
            </div>

            <div className="preview__content">
                <h4 className="preview__title">{movie.title}</h4>
                <div className="preview__sub">{movie.subTitle}</div>

                <div className="preview__actions">
                    <Link className="btn btn--play" to={`/xem-phim/${movie.slug}`}>
                        <i className="fa-solid fa-play" /> Xem ngay
                    </Link>

                    {/* 👇 NÚT THÍCH ĐÃ ĐƯỢC GẮN LOGIC */}
                    <button
                        className={`btn btn--ghost ${isLoved ? 'active-love' : ''}`}
                        onClick={handleToggleLove}
                        disabled={isLoading}
                        style={isLoved ? { color: '#e50914', borderColor: '#e50914' } : {}}
                    >
                        {isLoading ? (
                            <i className="fa-solid fa-spinner fa-spin" />
                        ) : (
                            <i className={isLoved ? "fa-solid fa-heart" : "fa-regular fa-heart"} />
                        )}
                        <span style={{marginLeft: 6}}>{isLoved ? "Đã thích" : "Thích"}</span>
                    </button>

                    <a className="btn btn--ghost" href="#">
                        <i className="fa-solid fa-circle-info" /> Chi tiết
                    </a>
                </div>

                <div className="preview__meta">
                    <span className="chip chip--imdb">
                        <strong>IMDb</strong> {movie.imdb}
                    </span>
                    <span className="chip">{movie.rate}</span>
                    <span className="chip">{movie.year}</span>
                    <span className="chip">{movie.duration}m</span>
                </div>

                <div className="preview__tags">
                    {movie.genres.slice(0, 4).map((g, idx) => (
                        <span key={idx} style={{ marginRight: 4 }}>
                            {getGenreTitle(g)} •
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

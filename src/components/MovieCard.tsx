import React from "react";
import {Movie} from "../data/mockData.ts";
import {Link} from "react-router-dom";

// 👇 1. Dùng Movie type và thêm 2 props
type MovieCardProps = Movie & {
    onMouseEnter: (e: React.MouseEvent<HTMLAnchorElement>, movie: Movie) => void;
    onMouseLeave: () => void;
    onRemove?: (id: number) => void;
    rank?: number;
};

// 👇 2. Nhận `props`
export const MovieCard: React.FC<MovieCardProps> = (props) => {
    // 👇 3. Tách các props ra
    const {
        poster,
        title,
        subTitle,
        tags,
        onMouseEnter,
        onMouseLeave,
        onRemove,
        slug,
        id,
        rank,
        ...movieObject // Lấy TẤT CẢ các props còn lại (id, genres, type...)
    } = props;

    // 👇 4. Tái tạo lại đối tượng movie hoàn chỉnh
    const movie: Movie = { poster, title, subTitle, tags,id,slug, ...movieObject };

    return (
        <div className="movie-card-wrapper" style={{position: 'relative'}}>
            {/* NẾU CÓ onRemove THÌ HIỂN THỊ NÚT X */}
            {onRemove && (
                <button
                    className="movie-card__remove"
                    onClick={(e) => {
                        e.preventDefault(); // Ngăn chặn click vào thẻ phim
                        e.stopPropagation();
                        onRemove(id);
                    }}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>
            )}

            <Link to={`/xem-phim/${slug}`} className="movie-card"
               onMouseEnter={(e) => onMouseEnter(e, movie)}
               onMouseLeave={onMouseLeave}
            >
                <div className="movie-card__thumb">
                    <img src={poster} alt={title} loading="lazy" />

                    {rank && (
                        <div className={`movie-rank rank-${rank}`}>
                            {rank}
                        </div>
                    )}

                    <div className="movie-card__badges">
                        <span className="movie-card__badge movie-card__badge--blue">
                            Vietsub
                        </span>
                    </div>
                </div>
                <div className="movie-card__info">
                    <h4 className="movie-card__title">{title}</h4>
                    <p className="movie-card__subtitle">{subTitle}</p>
                </div>
            </Link>
        </div>
    );
};

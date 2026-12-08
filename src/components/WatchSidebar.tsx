import React, {useEffect, useMemo, useState} from 'react';
import { Link } from "react-router-dom";
// 👇 1. Import hàm getRelatedMovies
import { MOCK_ALL_MOVIES, Movie } from '../data/mockData';
import { getRelatedMovies } from '../utils/recommendation';

type Props = {
    currentMovie?: Movie;
};

export const WatchSidebar: React.FC<Props> = ({ currentMovie }) => {
    const [relatedMovies, setRelatedMovies] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // 👇 2. Tính toán phim đề xuất dựa trên phim hiện tại
    // const relatedMovies = useMemo(() => {
    //     // Nếu chưa có phim hiện tại (đang load), trả về 5 phim đầu làm fallback
    //     if (!currentMovie) return MOCK_ALL_MOVIES.slice(0, 5);
    //
    //     // Gọi hàm thuật toán để tìm 5 phim liên quan nhất
    //     return getRelatedMovies(currentMovie, MOCK_ALL_MOVIES, 5);
    // }, [currentMovie]);

    useEffect(() => {
        if (currentMovie && currentMovie.id) {
            setIsLoading(true);
            console.log("Lấy phim đề xuất cho phim ID:", currentMovie.id);

            fetch(`http://localhost:8080/movie/${currentMovie.id}/recommend`)
                .then(res => res.json())
                .then(data => {
                    // Giả sử Spring Boot trả về format ApiResponse { code: 1000, result: [...] }
                    if (Array.isArray(data)) {
                        setRelatedMovies(data);
                        return;
                    }
                })
                .catch(err => {
                    console.error("Lỗi lấy phim đề xuất:", err);
                    setRelatedMovies([]);
                })
                .finally(() => setIsLoading(false));
        }
    }, [currentMovie]);

    return (
        <>
            {/* Phần Diễn viên */}
            <section className="actor-list">
                <h3 className="section-title">Diễn viên</h3>
                <div className="actor-list__grid">
                    {currentMovie && currentMovie.cast && currentMovie.cast.length > 0 ? (
                        currentMovie.cast.map(actor => (
                            <Link to={`/dien-vien/${actor.slug}`} key={actor.id} className="actor-list__item">
                                <img src={actor.image} alt={actor.name} />
                                <span>{actor.name}</span>
                            </Link>
                        ))
                    ) : (
                        <div style={{color: '#9ca3af', fontSize: '14px'}}>Đang cập nhật diễn viên...</div>
                    )}
                </div>
            </section>

            {/* Phần Đề xuất (Đã cập nhật logic) */}
            <section className="suggestion-list">
                <h3 className="section-title">Có thể bạn muốn xem</h3>
                <div className="suggestion-list__grid">
                    {/* 👇 Duyệt qua danh sách relatedMovies đã tính toán ở trên */}
                    {relatedMovies.map(movie => (
                        <Link to={`/xem-phim/${movie.slug}`} key={movie.id} className="suggestion-list__item">
                            <img src={movie.poster} alt={movie.title} />
                            <div className="suggestion-list__info">
                                <h4>{movie.title}</h4>
                                <div className="suggestion-list__meta">
                                    <span className="chip">{movie.rate || "T13"}</span>
                                    <span className="chip">{movie.year}</span>
                                    {/* Thêm điểm IMDb cho xịn */}
                                    {movie.imdb && (
                                        <span className="chip" style={{color: '#3371f5'}}>
                                            ★ {movie.imdb}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
};

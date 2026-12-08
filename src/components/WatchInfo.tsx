import React from 'react';
import {getGenreTitle, Movie} from '../data/mockData';
import { v4 as uuidv4 } from 'uuid';
import {useNavigate} from "react-router-dom";

type WatchInfoProps = {
    movie: Movie;
};

export const WatchInfo: React.FC<WatchInfoProps> = ({ movie }) => {
    const navigate = useNavigate();

    const handleCreateParty = () => {
        const roomId = uuidv4().slice(0, 8); // Tạo mã phòng ngắn 8 ký tự
        // Chuyển sang trang xem chung, kèm theo link video
        navigate(`/party/${roomId}`, {
            state: {
                videoUrl: movie.videoUrl,
                title: movie.title,           // Giả sử biến tên phim là movie.name
                subTitle: movie.subTitle, // Tên gốc (nếu có)
                description: movie.description,   // Mô tả phim
                posterUrl: movie.poster,     // Ảnh poster
                genre: movie.genres,
            }
        });
        console.log('Video URL:', movie.videoUrl);
    };

    return (
        <section className="watch-info">
            <div className="watch-info__poster">
                <img src={movie.poster} alt={movie.title} />
            </div>

            {/* Cột trái: Thông tin */}
            <div className="watch-info__details">
                <h2 className="watch-info__title">{movie.title}</h2>
                <p className="watch-info__subtitle">{movie.subTitle}</p>

                <div className="watch-info__meta">
                    <span className="chip chip--imdb2"><strong>IMDb</strong> {movie.imdb}</span>
                    <span className="chip2">Vietsub</span>
                    <span className="chip2">{movie.year}</span>
                    <span className="chip2">{movie.duration}</span>
                </div>

                <div className="watch-info__tags">
                    {movie.genres.map(genre => (
                        <span key={genre}>{getGenreTitle(genre)}</span>
                    ))}
                </div>

                <p className="watch-info__desc">{movie.description}</p>
                <a href="#" className="watch-info__more">
                    Thông tin phim <i className="fa-solid fa-chevron-right"></i>
                </a>
            </div>

            {/* Cột phải: Nút actions */}
            <div className="watch-info__actions">
                <button className="btn-action">
                    <i className="fa-regular fa-star"></i> Đánh giá
                </button>
                <button className="btn-action">
                    <i className="fa-regular fa-comment"></i> Bình luận
                </button>
                <button className="btn-action btn-action--rating">
                    <strong>4.0</strong>
                    <span>Đánh giá</span>
                </button>
                <button className="btn-action" onClick={handleCreateParty}>
                    <i className="fa-solid fa-users-viewfinder"></i>
                    Xem chung
                </button>
            </div>
        </section>
    );
};

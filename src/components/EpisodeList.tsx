import React from 'react';
import { Movie } from '../data/mockData';
import { useSearchParams} from "react-router-dom";

type EpisodeListProps = {
    movie: Movie;
    currentEp: number;
};

export const EpisodeList: React.FC<EpisodeListProps> = ({ movie, currentEp }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    // Nếu là phim bộ, bạn sẽ lặp qua danh sách tập
    // const [activeEpisode, setActiveEpisode] = useState(0); // Lưu index tập đang xem
    // Kiểm tra xem có phải phim bộ không
    const isSeries = movie.type === 'phim-bo' && movie.episodes && movie.episodes.length > 0;

    // 👇 HÀM XỬ LÝ KHI BẤM CHỌN TẬP (HOẶC BẢN CHIẾU)
    const handleEpisodeClick = (epIndex: number) => {
        if (movie.type === 'phim-bo') {
            // Phim bộ: Đẩy đủ ver, ss, ep
            setSearchParams({
                ver: "1",
                ss: "1",
                ep: String(epIndex + 1)
            });
        } else {
            // Phim lẻ: Chỉ đẩy ver
            setSearchParams({
                ver: "1"
            });
        }
    };

    return (
        <section className="episode-list">
            {/* 👇 HEADER CỦA PHẦN CHỌN TẬP (Giống hình bạn gửi) */}
            <div className="episode-list__header">
                <div className="episode-list__left">
                    {isSeries ? (
                        <button className="episode-season-btn">
                            Phần 1 <i className="fa-solid fa-caret-down"></i>
                        </button>
                    ) : (
                        <h3 className="section-title" style={{margin:0}}>Các bản chiếu</h3>
                    )}
                    <span className="chip-tag">
                        <i className="fa-regular fa-closed-captioning"></i> Phụ đề
                    </span>
                </div>

                {isSeries && (
                    <div className="episode-list__right">
                        <span>Rút gọn</span>
                        <button className="toggle-btn toggle-btn--on">
                            <div className="toggle-circle"></div>
                        </button>
                    </div>
                )}
            </div>

            <div className="episode-list__body">
                {isSeries ? (
                    /* --- PHIM BỘ (GRID) --- */
                    <div className="episode-grid">
                        {movie.episodes?.map((ep, index) => {
                            const episodeNumber = index + 1;
                            const isActive = episodeNumber === currentEp;

                            return (
                                <button
                                    key={ep.id}
                                    className={`episode-btn ${isActive ? 'episode-btn--active' : ''}`}
                                    // Gọi hàm click khi chọn tập
                                    onClick={() => handleEpisodeClick(index)}
                                >
                                    <i className="fa-solid fa-play"></i> {ep.title}
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    /* === GIAO DIỆN PHIM LẺ (Thẻ to như cũ) === */
                    <div className="episode-list__grid">
                        <div
                            className="episode-list__item episode-list__item--active"
                            onClick={() => handleEpisodeClick(0)} // Click vào cũng set ?ver=1
                            style={{cursor: 'pointer'}}
                        >
                            <div className="episode-list__thumb">
                                <img src={movie.poster} alt={movie.title} />
                                <span className="episode-list__tag">Đang xem</span>
                            </div>
                            <div className="episode-list__info">
                                <span>Phụ đề</span>
                                <h4>{movie.title}</h4>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/*<h3 className="section-title">Các bản chiếu</h3>*/}
            {/*<div className="episode-list__grid">*/}
            {/*    /!* Đây là 1 item, nếu là phim bộ thì bạn map qua đây *!/*/}
            {/*    <a href="#" className="episode-list__item episode-list__item--active">*/}
            {/*        <div className="episode-list__thumb">*/}
            {/*            <img src={movie.poster} alt={movie.title} />*/}
            {/*            <span className="episode-list__tag">Đang xem</span>*/}
            {/*        </div>*/}
            {/*        <div className="episode-list__info">*/}
            {/*            <span>Phụ đề</span>*/}
            {/*            <h4>{movie.title}</h4>*/}
            {/*        </div>*/}
            {/*    </a>*/}
            {/*    /!* Thêm các tập khác ở đây nếu là phim bộ *!/*/}
            {/*</div>*/}
        </section>
    );
};

import React, {useEffect, useMemo, useState} from 'react';
import { useParams } from 'react-router-dom';
import { Actor, MOCK_ALL_MOVIES } from '../data/mockData';
import { MovieGrid } from '../components/MovieGrid';
import {useActorList} from "../hooks/useActorList.ts";
import {useActorDetail} from "../hooks/useActorDetail.ts";

export const ActorDetailPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();

    // 👇 1. Dùng Hook lấy dữ liệu từ Backend
    const { data: actor, isLoading } = useActorDetail(slug || "");

    // Hook like (giữ nguyên logic ở câu trả lời trước)
    const { toggleActorList, isLoading: isLiking } = useActorList();

    // State isLoved không cần useState nữa, lấy trực tiếp từ data API
    // Nhưng để làm chức năng Optimistic Update (đổi màu ngay khi bấm), bạn có thể dùng state đệm
    const [isLovedState, setIsLovedState] = useState(false);

    // Sync state khi data về
    useEffect(() => {
        if (actor) {
            setIsLovedState(actor.actorLove);
        }
    }, [actor]);

    const handleToggleLike = async () => {
        if (!actor) return;
        const success = await toggleActorList(actor.id, isLovedState);
        if (success) setIsLovedState(!isLovedState);
    };

    if (isLoading) return <div className="loading">Đang tải...</div>;

    // const [actor, setActor] = useState<Actor | null>(null);
    // const [isLoved, setIsLoved] = useState(false);
    //
    // const { toggleActorList, isLoading } = useActorList();
    //
    // useEffect(() => {
    //     if (!slug) return;
    //
    //     let foundActor: Actor | undefined;
    //
    //     // // Cách 1: Tìm trong danh sách yêu thích trước (nhanh hơn)
    //     // foundActor = MOCK_FAVORITE_ACTORS.find(a => a.slug === slug);
    //
    //     // Cách 2: Nếu chưa thấy, tìm trong toàn bộ danh sách phim (quét qua cast của từng phim)
    //     if (!foundActor) {
    //         for (const movie of MOCK_ALL_MOVIES) {
    //             const match = movie.cast?.find(a => a.slug === slug);
    //             if (match) {
    //                 foundActor = match;
    //                 break; // Tìm thấy thì dừng ngay
    //             }
    //         }
    //     }
    //
    //     if (foundActor) {
    //         setActor(foundActor);
    //         setIsLoved(foundActor.actorLove || false);
    //     }
    //     window.scrollTo(0, 0);
    // }, [slug]);
    //
    // // 2. Tìm các phim mà diễn viên này tham gia
    // const participatedMovies = useMemo(() => {
    //     if (!slug) return [];
    //
    //     // Lọc phim nào có chứa diễn viên có slug này trong mảng cast
    //     return MOCK_ALL_MOVIES.filter(movie =>
    //         movie.cast?.some(a => a.slug === slug)
    //     );
    // }, [slug]);
    //
    // const handleToggleLike = async () => {
    //     if (!actor) return;
    //
    //     // Gọi API
    //     const success = await toggleActorList(actor.id, isLoved);
    //
    //     // Nếu thành công -> Đổi màu nút ngay lập tức
    //     if (success) {
    //         setIsLoved(!isLoved);
    //     }
    // };

    if (!actor) return <div style={{padding: "100px", color: "#fff", textAlign: "center"}}>Đang tải thông tin...</div>;

    return (
        <div className="actor-detail-page">
            <div className="actor-layout">

                {/* CỘT TRÁI: THÔNG TIN DIỄN VIÊN */}
                <aside className="actor-sidebar">
                    <div className="actor-avatar-large">
                        <img src={actor.image} alt={actor.name} />
                    </div>

                    <h1 className="actor-name">{actor.name}</h1>

                    <div className="actor-actions">
                        {/*<button*/}
                        {/*    className={`btn-actor-action btn-like ${isLovedState ? 'active' : ''}`}*/}
                        {/*    onClick={handleToggleLike}*/}
                        {/*>*/}
                        {/*    /!* Icon tim *!/*/}
                        {/*    {isLovedState ? "Đã thích" : "Yêu thích"}*/}
                        {/*</button>*/}
                        <button
                            className={`btn btn--secondary ${isLovedState ? 'active-love' : ''}`} // Thêm class active-love nếu thích
                            onClick={handleToggleLike}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <i className="fa-solid fa-spinner fa-spin"></i>
                            ) : isLovedState ? (
                                // Nếu đã thích: Tim đặc + Màu đỏ (xử lý bằng class hoặc inline style)
                                <i className="fa-solid fa-heart" style={{ color: '#e50914' }}></i>
                            ) : (
                                // Nếu chưa thích: Tim rỗng
                                <i className="fa-regular fa-heart"></i>
                            )}
                            <span style={{ marginLeft: 5 }}>
                            {isLovedState ? "Đã thích" : "Thích"}
                        </span>
                        </button>
                        <button className="btn-actor-action btn-share">
                            <i className="fa-solid fa-paper-plane"></i> Chia sẻ
                        </button>
                    </div>

                    <div className="actor-info-list">
                        <div className="info-item">
                            <span className="label">Tên gọi khác:</span>
                            <span className="value">{actor.otherName || "Đang cập nhật"}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Giới thiệu:</span>
                            <span className="value bio">{actor.bio || "Đang cập nhật"}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Giới tính:</span>
                            <span className="value">{actor.gender || "Đang cập nhật"}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Ngày sinh:</span>
                            <span className="value">{actor.dob || "Đang cập nhật"}</span>
                        </div>
                    </div>
                </aside>

                {/* CỘT PHẢI: DANH SÁCH PHIM */}
                <main className="actor-content">
                    <div className="actor-content-header">
                        <h2 className="section-title">Các phim đã tham gia</h2>
                        <div className="filter-buttons">
                            <button className="filter-btn active">Tất cả</button>
                        </div>
                    </div>

                    {actor.participatedMovies && actor.participatedMovies.length > 0 ? (
                        <MovieGrid movies={actor.participatedMovies} />
                    ) : (
                        <div>Chưa có phim nào.</div>
                    )}
                </main>
            </div>
        </div>
    );
};

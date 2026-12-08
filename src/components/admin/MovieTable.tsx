import React, { useState, useEffect } from 'react';
import {getGenreTitle, Movie} from '../../data/mockData';

type Props = {
    movies: Movie[];
    onEdit: (movie: Movie) => void;
    onDelete: (id: number | string) => void;
};

export const MovieTable: React.FC<Props> = ({ movies, onEdit, onDelete }) => {
    // --- CẤU HÌNH PHÂN TRANG ---
    const ITEMS_PER_PAGE = 10;
    const [currentPage, setCurrentPage] = useState(1);

    // Reset về trang 1 nếu danh sách phim thay đổi (ví dụ khi tìm kiếm)
    useEffect(() => {
        setCurrentPage(1);
    }, [movies]);

    // --- TÍNH TOÁN DỮ LIỆU HIỂN THỊ ---
    const totalPages = Math.ceil(movies.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentMovies = movies.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    // --- HÀM CHUYỂN TRANG ---
    const goToPage = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="table-wrapper">
            <div className="table-container">
                <table className="admin-table">
                    <thead>
                    <tr>
                        <th width="60">Ảnh</th>
                        <th>Tên phim</th>
                        <th>Loại phim</th>
                        <th>Năm</th>
                        <th>IMDb</th>
                        <th>Thời lượng</th>
                        <th>Quốc gia</th>
                        <th width="120">Hành động</th>
                    </tr>
                    </thead>
                    <tbody>
                    {currentMovies.length > 0 ? (
                        currentMovies.map(movie => (
                            <tr key={movie.id}>
                                <td>
                                    <img src={movie.poster} alt="" className="table-thumb" />
                                </td>
                                <td>
                                    <div className="table-title">{movie.title}</div>
                                    <div className="table-sub">{movie.subTitle}</div>
                                </td>
                                <td>{getGenreTitle(movie.type)}</td>
                                <td>{movie.year}</td>
                                <td><span className="badge-imdb">{movie.imdb}</span></td>
                                <td>{movie.duration}</td>
                                <td>{movie.country?.toUpperCase()}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button className="btn-icon edit" onClick={() => onEdit(movie)}>
                                            <i className="fa-solid fa-pen"></i>
                                        </button>
                                        <button className="btn-icon delete" onClick={() => onDelete(movie.id)}>
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} style={{textAlign: 'center', padding: '30px', color: '#6b7280'}}>
                                Không tìm thấy phim nào.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            {/* --- THANH PHÂN TRANG --- */}
            {totalPages > 1 && (
                <div className="table-pagination">
                    <span className="page-info">
                        Hiển thị {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, movies.length)} của {movies.length}
                    </span>

                    <div className="pagination-controls">
                        <button
                            className="page-btn"
                            disabled={currentPage === 1}
                            onClick={() => goToPage(currentPage - 1)}
                        >
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>

                        {/* Tạo mảng số trang để map */}
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                className={`page-btn ${currentPage === page ? 'active' : ''}`}
                                onClick={() => goToPage(page)}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            className="page-btn"
                            disabled={currentPage === totalPages}
                            onClick={() => goToPage(currentPage + 1)}
                        >
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

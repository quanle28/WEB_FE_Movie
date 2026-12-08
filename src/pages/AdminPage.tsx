import React, { useState } from 'react';
import { MOCK_ALL_MOVIES, Movie } from '../data/mockData';
// Import các component con
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { MovieTable } from '../components/admin/MovieTable';
import { MovieFormModal } from '../components/admin/MovieFormModal';
import {useAddMovie, useDeleteMovie, useMovies, useUpdateMovie} from "../hooks/useMovies.ts";

export const AdminPage: React.FC = () => {
    // --- STATE ---
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentMovie, setCurrentMovie] = useState<Partial<Movie>>({});

    const { data: movies = [], isLoading, isError } = useMovies(searchTerm);
    const addMutation = useAddMovie();
    const updateMutation = useUpdateMovie();

    // 2. Hook Xóa
    const deleteMutation = useDeleteMovie();

    // 1. Xóa phim
    const handleDelete = (id: number | string) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa phim này?')) {
            deleteMutation.mutate(Number(id));
        }
    };

    // 2. Chuẩn bị dữ liệu để Thêm mới
    const handleAddNew = () => {
        setCurrentMovie({
            title: '',
            subTitle: '',
            year: new Date().getFullYear().toString(),
            imdb: '0.0',
            type: 'phim-le',
            poster: '',
            description: '',
            cast: [],
            episodes: [],
            genres: []
        });
        setIsModalOpen(true);
    };

    // 3. Chuẩn bị dữ liệu để Sửa
    const handleEdit = (movie: Movie) => {
        setCurrentMovie(movie);
        setIsModalOpen(true);
    };

    // 4. Lưu dữ liệu (Nhận data từ Modal gửi lên)
    const handleSave = (movieData: Partial<Movie>) => {
        if (movieData.id) {
            // --- LOGIC SỬA (PATCH) ---
            updateMutation.mutate(
                {
                    id: movieData.id,
                    movie: movieData
                },
                {
                    onSuccess: () => {
                        setIsModalOpen(false); // Chỉ đóng modal khi thành công
                        // Alert đã có trong hook
                    }
                }
            );
        } else {
            // --- LOGIC THÊM (POST) ---

            // Loại bỏ ID giả (nếu frontend lỡ sinh ra ID tạm) để Backend tự tạo ID
            const { id, ...payload } = movieData;

            // Xử lý dữ liệu trước khi gửi nếu cần (VD: convert genres từ mảng sang chuỗi nếu backend đổi ý)
            // Hiện tại backend nhận List<String> genres nên để nguyên mảng là OK.

            addMutation.mutate(payload, {
                onSuccess: () => {
                    setIsModalOpen(false);
                }
            });
        }

        console.log('Dữ liệu phim cần lưu:', movieData);
    };

    // Lọc tìm kiếm
    // const filteredMovies = movies.filter(m =>
    //     m.title.toLowerCase().includes(searchTerm.toLowerCase())
    // );

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <AdminSidebar />

            {/* Nội dung chính */}
            <main className="admin-content">
                <header className="admin-header">
                    <h1>Danh sách phim</h1>
                    <button className="btn-add-new" onClick={handleAddNew}>
                        <i className="fa-solid fa-plus"></i> Thêm phim mới
                    </button>
                </header>

                {/* Thanh tìm kiếm */}
                <div className="admin-toolbar">
                    <div className="search-box">
                        <i className="fa-solid fa-search"></i>
                        <input
                            type="text"
                            placeholder="Tìm kiếm phim..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="stats">
                        Tổng số: <strong>{movies.length}</strong> phim
                    </div>
                </div>

                {/* Bảng phim (Truyền props xuống) */}
                {isLoading ? (
                    <div style={{ textAlign: 'center', padding: '20px' }}>Đang tải dữ liệu...</div>
                ) : isError ? (
                    <div style={{ color: 'red', textAlign: 'center' }}>Lỗi không tải được phim!</div>
                ) : (
                    <MovieTable
                        movies={movies} // Truyền trực tiếp movies từ API (đã được lọc ở server)
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
            </main>

            {/* Modal (Truyền props xuống) */}
            <MovieFormModal
                isOpen={isModalOpen}
                initialData={currentMovie}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
            />

            {(addMutation.isPending || updateMutation.isPending || deleteMutation.isPending) && (
                <div className="loading-overlay">
                    <div className="spinner"></div>
                    <span>Đang xử lý...</span>
                </div>
            )}
        </div>
    );
};

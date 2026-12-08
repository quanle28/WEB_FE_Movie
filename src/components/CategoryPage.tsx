import React, {useState, useEffect, useMemo} from "react";
import {MovieGrid} from "./MovieGrid.tsx";
import {Pagination} from "./Pagination.tsx";
import {useLocation, useParams} from "react-router-dom";
import {Movie, MOCK_ALL_MOVIES, FilterState} from "../data/mockData.ts";
import {FilterPanel} from "./FilterPanel.tsx";
import {useMovies} from "../hooks/useMovies.ts";


const getTitleFromSlug = (slug: string): string => {
    const titleMap: { [key: string]: string } = {
        // thể loại
        "anime": "Anime",
        "bi-an": "Bí Ẩn",
        "hanh-dong": "Hành Động",

        // chu đề
        "marvel": "Marvel",
        "keo-ly-slayyy": "Kẹo Lỳ Slayyy",
        "sitcom": "Sitcom",
        "4k": "4K",
        "long-tieng-cuc-manh": "Lồng Tiếng Cực Mạnh",
        "dinh-noc": "Đỉnh Nóc",
        "xuyen-khong": "Xuyên Không",
        "9x": "9x",
        "co-trang": "Cổ Trang",
        "tham-vong": "Tham Vọng",
        "chua-lanh": "Chữa Lành",
        "phu-thuy": "Phù Thủy",

        //quốc gia
        "anh": "Phim Anh",
        "han-quoc": "Phim Hàn Quốc",
        "canada": "Phim Canada",
        // Thêm các thể loại khác ở đây
    };
    return titleMap[slug] || slug.charAt(0).toUpperCase() + slug.slice(1);
};

export const CategoryPage: React.FC = () => {
    const { slug, slugCountry, slugChuDe } = useParams();
    const location = useLocation(); // Sẽ cho biết pathname (ví dụ: '/phim-le')
    // console.log("location.pathname:", location.pathname);
    // console.log("slug:", slug);

    // 👇 2. Sử dụng Hook để lấy TOÀN BỘ phim từ API (đã được cache)
    // moviesRaw: Danh sách gốc (1000 phim)
    // isLoading: Trạng thái đang tải từ API
    const { data: moviesRaw = [], isLoading: isFetchingAPI } = useMovies();

    // 👇 2. State quản lý đóng/mở Filter và giá trị Filter
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [filters, setFilters] = useState<FilterState>({
        country: 'all',
        type: 'all',
        rating: 'all',
        genre: 'all',
        quality: 'all',
        year: 'all',
        sort: 'newest'
    });

    const [categoryTitle, setCategoryTitle] = useState("");

    const [allMovies, setAllMovies] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    // Thông số 8 phim/hàng, 4 hàng/trang
    const ITEMS_PER_ROW = 8;
    const ROWS_PER_PAGE = 4;
    const ITEMS_PER_PAGE = ITEMS_PER_ROW * ROWS_PER_PAGE; // => 32 phim mỗi trang

    // 👇 3. Effect này chỉ để CẬP NHẬT FILTER & TITLE khi URL thay đổi
    // (Không còn logic lọc phim hay setTimeout ở đây nữa)
    useEffect(() => {
        setCurrentPage(1); // Reset về trang 1 khi đổi URL

        let newFilters: FilterState = {
            country: 'all', type: 'all', rating: 'all',
            genre: 'all', quality: 'all', year: 'all', sort: 'newest'
        };
        let title = "";

        if (location.pathname === "/phim-le") {
            title = "Phim lẻ";
            newFilters.type = "phim-le";
        } else if (location.pathname === "/phim-bo") {
            title = "Phim bộ";
            newFilters.type = "phim-bo";
        } else if (slugCountry) {
            title = getTitleFromSlug(slugCountry);
            newFilters.country = slugCountry;
        } else if (slug) { // Category/Genre
            title = getTitleFromSlug(slug);
            newFilters.genre = slug;
        } else if (slugChuDe) {
            title = getTitleFromSlug(slugChuDe);
            // Chủ đề thường là 1 array riêng, ta có thể xử lý ở bước lọc
        }

        setCategoryTitle(title);
        setFilters(newFilters); // Cập nhật bộ lọc hiện tại theo URL

    }, [location.pathname, slug, slugCountry, slugChuDe]);


    // 👇 4. useMemo: Logic LỌC phim nằm ở đây (Client-side Filtering)
    // Tự động chạy lại mỗi khi `moviesRaw` (data API) hoặc `filters` thay đổi
    const filteredMovies = useMemo(() => {
        if (!moviesRaw.length) return [];

        return moviesRaw.filter(movie => {
            // 1. Lọc theo Loại phim
            if (filters.type !== 'all' && movie.type !== filters.type) return false;

            // 2. Lọc theo Quốc gia
            if (filters.country !== 'all' && movie.country !== filters.country) return false;

            // 3. Lọc theo Thể loại (genre là mảng)
            if (filters.genre !== 'all' && !movie.genres?.includes(filters.genre)) return false;

            // 4. Lọc theo Chủ đề (Chỉ từ URL slugChuDe - xử lý đặc biệt)
            if (slugChuDe && !movie.topics?.includes(slugChuDe)) return false;

            // 5. Các bộ lọc khác (Năm, Rating...)
            if (filters.year !== 'all' && movie.year !== filters.year) return false;
            if (filters.rating !== 'all' && movie.rate !== filters.rating) return false;

            return true;
        });
        // Bạn có thể thêm logic .sort() ở đây nếu cần sắp xếp
    }, [moviesRaw, filters, slugChuDe]);


    // 👇 5. Xử lý nút "Áp dụng" từ FilterPanel
    // Thực tế: Ta chỉ cần setFilters, useMemo phía trên sẽ tự động lọc lại
    const handleApplyFilter = (newFilterState: FilterState) => {
        setFilters(newFilterState);
        setIsFilterOpen(false);
        setCurrentPage(1);
    };

    // 👇 6. Phân trang trên danh sách ĐÃ LỌC (filteredMovies)
    const totalPages = Math.ceil(filteredMovies.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentMovies = filteredMovies.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    // useEffect(() => {
    //     setIsLoading(true);
    //     setCurrentPage(1);
    //
    //     // A. Thiết lập giá trị mặc định cho Filters dựa trên URL
    //     let newFilters: FilterState = {
    //         country: 'all', type: 'all', rating: 'all',
    //         genre: 'all', quality: 'all', year: 'all', sort: 'newest'
    //     };
    //     let title = "";
    //     let currentTopicSlug = ""; // Xử lý riêng cho Topic vì nó không nằm trong FilterState chuẩn
    //
    //     if (location.pathname === "/phim-le") {
    //         title = "Phim lẻ";
    //         newFilters.type = "phim-le";
    //     } else if (location.pathname === "/phim-bo") {
    //         title = "Phim bộ";
    //         newFilters.type = "phim-bo";
    //     } else if (slugCountry) {
    //         title = getTitleFromSlug(slugCountry);
    //         newFilters.country = slugCountry;
    //     } else if (slug) { // slugCategory
    //         title = getTitleFromSlug(slug);
    //         newFilters.genre = slug;
    //     } else if (slugChuDe) {
    //         title = getTitleFromSlug(slugChuDe);
    //         currentTopicSlug = slugChuDe;
    //     }
    //
    //     setCategoryTitle(title);
    //     setFilters(newFilters); // Cập nhật state để UI Filter Panel hiển thị đúng
    //
    //     // B. Logic lọc dữ liệu (Kết hợp cả Filters từ URL và Logic Topic)
    //     const performFilter = () => {
    //         const filtered = MOCK_ALL_MOVIES.filter(movie => {
    //             // 1. Lọc theo Loại phim (URL hoặc Panel)
    //             if (newFilters.type !== 'all' && movie.type !== newFilters.type) return false;
    //
    //             // 2. Lọc theo Quốc gia (URL hoặc Panel)
    //             if (newFilters.country !== 'all' && movie.country !== newFilters.country) return false;
    //
    //             // 3. Lọc theo Thể loại (URL hoặc Panel) - genre trong data là mảng
    //             if (newFilters.genre !== 'all' && !movie.genres.includes(newFilters.genre)) return false;
    //
    //             // 4. Lọc theo Chủ đề (Chỉ từ URL)
    //             if (currentTopicSlug && !movie.topics.includes(currentTopicSlug)) return false;
    //
    //             // 5. Các bộ lọc khác từ Panel (Năm, Rating...)
    //             if (newFilters.year !== 'all' && movie.year !== newFilters.year) return false;
    //             if (newFilters.rating !== 'all' && movie.rate !== newFilters.rating) return false;
    //
    //             return true;
    //         });
    //
    //         // (Thêm logic sắp xếp ở đây nếu cần dựa trên newFilters.sort)
    //
    //         setAllMovies(filtered);
    //         setIsLoading(false);
    //     };
    //
    //     // Giả lập delay
    //     const timer = setTimeout(performFilter, 500);
    //     return () => clearTimeout(timer);
    //
    // }, [slug, location.pathname, slugCountry, slugChuDe]);
    //
    //
    // // 👇 4. Hàm xử lý khi người dùng bấm "Lọc kết quả" từ Panel
    // const handleApplyFilter = () => {
    //     setIsLoading(true);
    //     setIsFilterOpen(false);
    //
    //     // Logic lọc tương tự như trên, nhưng dùng state 'filters' hiện tại (do người dùng chỉnh)
    //     // Lưu ý: Nếu đang ở trang Chủ đề, ta vẫn phải giữ logic lọc chủ đề (lấy từ URL)
    //     // Tuy nhiên, để đơn giản, bộ lọc này sẽ lọc trên tập dữ liệu MOCK_ALL_MOVIES gốc
    //
    //     const filtered = MOCK_ALL_MOVIES.filter(movie => {
    //         if (filters.type !== 'all' && movie.type !== filters.type) return false;
    //         if (filters.country !== 'all' && movie.country !== filters.country) return false;
    //         if (filters.genre !== 'all' && !movie.genres.includes(filters.genre)) return false;
    //         if (filters.year !== 'all' && movie.year !== filters.year) return false;
    //         if (filters.rating !== 'all' && movie.rate !== filters.rating) return false;
    //
    //         // Nếu đang ở trang chủ đề, ta cần đảm bảo vẫn lọc theo chủ đề đó
    //         if (slugChuDe && !movie.topics.includes(slugChuDe)) return false;
    //
    //         return true;
    //     });
    //
    //     setTimeout(() => {
    //         setAllMovies(filtered);
    //         setIsLoading(false);
    //     }, 500);
    // };
    //
    // // Tính toán phân trang
    // const totalPages = Math.ceil(allMovies.length / ITEMS_PER_PAGE);
    // const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    // const endIndex = startIndex + ITEMS_PER_PAGE;
    // const currentMovies = allMovies.slice(startIndex, endIndex);

    // Xử lý khi nhấn đổi trang
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        // Cuộn lên đầu trang
        window.scrollTo(0, 0);
    };

    return (
        <main className="category-page">
            <h1 className="category-page__title">{categoryTitle}</h1>

            {/* Thanh "Bộ lọc" */}
            <div className="filter-bar">
                <button
                    className="filter-bar__button"
                    onClick={() => setIsFilterOpen(!isFilterOpen)} // Toggle mở panel
                >
                    <i className="fa-solid fa-filter"></i> {/* Đổi icon cho hợp */}
                    <span>Bộ lọc</span>
                </button>
            </div>

            <FilterPanel
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                filters={filters}
                setFilters={setFilters}
                onApply={() => handleApplyFilter(filters)}
            />

            {/* Lưới phim */}
            {isFetchingAPI ? (
                <div className="loading-spinner">Đang tải phim từ Server...</div>
            ) : currentMovies.length > 0 ? (
                <MovieGrid movies={currentMovies} />
            ) : (
                <div className="empty-state">Không tìm thấy phim phù hợp.</div>
            )}

            {/* Phân trang */}
            {!isFetchingAPI && totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </main>
    );
};

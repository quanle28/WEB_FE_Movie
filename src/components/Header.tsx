import React, {useEffect, useRef, useState} from "react";
import LogoMovie from "../assets/LOGOOO.svg";
import {AuthModal} from "./AuthModal.tsx";

import {Link, useNavigate} from "react-router-dom";
import {MOCK_USER} from "../data/mockData.ts";
import {toast} from "react-toastify";
import {useSearchMovies} from "../hooks/useSearchMovies.ts";

export const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isGenreOpen, setIsGenreOpen] = useState(false);
    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [isMoreOpen, setIsMoreOpen] = useState(false);

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState<"login" | "register">("login");

    // --- BẮT ĐẦU: STATE MỚI CHO TÌM KIẾM ---
    const [searchQuery, setSearchQuery] = useState("");
    // 2. Gọi Hook tìm kiếm (Nó tự động debounce và gọi API khi searchQuery đổi)
    const { movies: searchMovies, casts: searchCasts, isLoading: isSearching } = useSearchMovies(searchQuery);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    // --- KẾT THÚC: STATE MỚI CHO TÌM KIẾM ---

    const genreRef = useRef<HTMLDivElement | null>(null);
    const countryRef = useRef<HTMLDivElement | null>(null);
    const moreRef = useRef<HTMLDivElement | null>(null);
    const searchRef = useRef<HTMLDivElement | null>(null);

    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false); // Trạng thái đăng nhập (mặc định false)
    const [showUserMenu, setShowUserMenu] = useState(false); // Trạng thái hiện menu sổ xuống
    const userMenuRef = useRef<HTMLDivElement>(null); // Ref để click ra ngoài thì đóng menu
    const [user, setUser] = useState<any>(null); // Lưu thông tin user sau khi login
    const [isUserLoading, setIsUserLoading] = useState(true); // Thêm state loading cho user

    // 1. Hàm gọi API lấy profile mới nhất
    const fetchUserProfile = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            setIsLoggedIn(false);
            setUser(null);
            setIsUserLoading(false);
            return;
        }

        try {
            // Thay URL này bằng đường dẫn API thật của bạn
            const response = await fetch("http://localhost:8080/user/profile", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}` // Gửi token lên server
                }
            });

            if (response.ok) {
                const userData = await response.json();
                // Giả sử cấu trúc trả về là { code: 1000, result: { ...user info } }

                setIsLoggedIn(true);
                setUser(userData);

                console.log("Fetched user profile:", userData);

                // (Tùy chọn) Cập nhật lại localStorage nếu cần thiết, nhưng state là quan trọng nhất
                if(userData.username) localStorage.setItem('username', userData.username);
                if(userData.role) localStorage.setItem('role', userData.role);
            } else {
                // Token hết hạn hoặc không hợp lệ -> Logout
                console.warn("Token invalid or expired");
                handleLogout();
            }
        } catch (error) {
            console.error("Failed to fetch user profile:", error);
            // Có thể chọn logout hoặc giữ trạng thái cũ tùy chiến lược
            // Ở đây mình chọn không logout ngay để tránh lỗi mạng làm văng user
        } finally {
            setIsUserLoading(false);
        }
    };

    // 2. Gọi API khi component mount (F5 trang)
    useEffect(() => {
        fetchUserProfile();
    }, [localStorage.getItem('username'), localStorage.getItem('password')]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        // cleanup
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // click ngoài đóng tất cả dropdown
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            if (genreRef.current && !genreRef.current.contains(target)) {
                setIsGenreOpen(false);
            }
            if (countryRef.current && !countryRef.current.contains(target)) {
                setIsCountryOpen(false);
            }
            if (moreRef.current && !moreRef.current.contains(target)) {
                setIsMoreOpen(false);
            }
            if (searchRef.current && !searchRef.current.contains(target)) {
                setIsSearchOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // --- BẮT ĐẦU: EFFECT MỚI ĐỂ LỌC KẾT QUẢ TÌM KIẾM ---
    useEffect(() => {
        if (searchQuery.trim() !== "" && (searchMovies.length > 0 || searchCasts.length > 0)) {
            setIsSearchOpen(true);
        } else if (searchQuery.trim() === "") {
            setIsSearchOpen(false);
        }
    }, [searchQuery, searchMovies, searchCasts]);


    const handleLoginSuccess = (userData: any) => {
        // 1. Lưu thông tin vào localStorage (BẮT BUỘC)
        if (userData.token) localStorage.setItem('token', userData.token);
        if (userData.username) localStorage.setItem('username', userData.username);
        if (userData.role) localStorage.setItem('role', userData.role);

        setIsUserLoading(true);
        // fetchUserProfile();
        // 2. Load lại trang ngay lập tức
        // Việc này sẽ kích hoạt useEffect chạy lại từ đầu, đọc localStorage và set isLoggedIn = true
        // toast.success("Đăng nhập thành công!");

        if (userData.role === 'admin') {
            navigate('/admin');
        } else {
            navigate('/');
        }
    };

    // Hàm đăng xuất
    const handleLogout = () => {
        setIsLoggedIn(false);
        setShowUserMenu(false);
        setUser(null); // Xóa user state
        toast.info("Đã đăng xuất")

        // Yêu cầu: clear localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('role');

        window.location.reload();
        // navigate("/");
    }

    // 👇 EFFECT CLICK OUTSIDE CHO USER MENU
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
                setShowUserMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            <header className={`header ${isScrolled ? "header--scrolled" : ""}`}>
                {/* Logo */}
                <div className="header__left">
                    <div className="header__logo">
                        <a href="/">
                            <img src={LogoMovie} alt={""} className="header__logo-img" />
                        </a>
                    </div>
                </div>

                {/* Search */}
                <div className="header__search" ref={searchRef}>
                    <span className="header__search-icon">
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </span>
                    <input
                        type="text"
                        placeholder="Tìm kiếm phim, diễn viên"
                        className="header__search-input"
                        value={searchQuery} // 👈
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => { // 👈 Mở khi focus (nếu có query)
                            if (searchQuery.trim() !== "") {
                                setIsSearchOpen(true);
                            }
                        }}
                    />
                    {isSearching && <i className="fa-solid fa-spinner fa-spin header__search-loading"></i>}

                    {/* Nút X để xóa query (giống trong hình) */}
                    {searchQuery && (
                        <button
                            type="button"
                            className="header__search-clear"
                            onClick={() => setSearchQuery("")} // 👈
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    )}

                    {/* 👇 KHUNG KẾT QUẢ TÌM KIẾM (MỚI) */}
                    {isSearchOpen && (
                        <div className="search-results">
                            {/* PHẦN 1: PHIM */}
                            {searchMovies.length > 0 && (
                                <>
                                    <h4 className="search-results__title">Danh sách phim</h4>
                                    <ul className="search-results__list">
                                        {searchMovies.slice(0, 5).map((movie) => ( // Lấy tối đa 5 phim
                                            <li key={movie.id} className="search-results__item">
                                                <Link to={`/xem-phim/${movie.slug}`}>
                                                    <img
                                                        src={movie.poster}
                                                        alt={movie.title}
                                                        className="search-results__poster"
                                                    />
                                                    <div className="search-results__info">
                                                        <div className="search-results__name">{movie.title}</div>
                                                        <div className="search-results__sub">{movie.subTitle || movie.title}</div>
                                                        <div className="search-results__meta">
                                                            <span>{movie.year}</span>
                                                            <span>{movie.quality || 'HD'}</span>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            {/* PHẦN 2: DIỄN VIÊN (Nếu có) */}
                            {searchCasts.length > 0 && (
                                <>
                                    <h4 className="search-results__title" style={{marginTop: 10}}>Danh sách diễn viên</h4>
                                    <ul className="search-results__list">
                                        {searchCasts.slice(0, 5).map((cast) => (
                                            <li key={cast.id} className="search-results__item cast-item">
                                                <Link to={`/dien-vien/${cast.slug}`}>
                                                    <img
                                                        src={cast.image || "https://i.pravatar.cc/100"}
                                                        className="search-results__avatar" // CSS cho avatar tròn
                                                        alt={cast.name}
                                                    />
                                                    <div className="search-results__info">
                                                        <div className="search-results__name">{cast.name}</div>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            {/* TRƯỜNG HỢP KHÔNG CÓ KẾT QUẢ */}
                            {!isSearching && searchMovies.length === 0 && searchCasts.length === 0 && (
                                <div className="search-results__empty">
                                    Không tìm thấy kết quả cho "{searchQuery}"
                                </div>
                            )}
                        </div>
                    )}
                </div>
                {/* Hết phần Search */}

                {/* Menu */}
                <nav className="header__nav">
                    <Link to="/phim-le">Phim Lẻ</Link>
                    <Link to="/phim-bo">Phim Bộ</Link>

                    <div
                        className="header__nav-item header__nav-item--dropdown"
                        ref={genreRef}
                    >
                        <button
                            type="button"
                            className="header__nav-btn"
                            onClick={() => {
                                setIsGenreOpen((p) => !p);
                                setIsCountryOpen(false);
                                setIsMoreOpen(false);
                            }}
                        >
                            Thể loại <i className="fa-solid fa-caret-down"></i>
                        </button>

                        {isGenreOpen && (
                            <div className="header__mega">
                                <div className="header__mega-inner">
                                    <Link to="/category/anime">Anime</Link>
                                    <Link to="/category/bi-an">Bí Ẩn</Link>
                                    <Link to="/category/chien-tranh">Chiến Tranh</Link>
                                    <Link to="/category/chieu-rap">Chiếu Rạp</Link>
                                    <Link to="/category/chuyen-the">Chuyển Thể</Link>
                                    <Link to="/category/chinh-kich">Chính Kịch</Link>
                                    <Link to="/category/chinh-luan">Chính Luận</Link>
                                    <Link to="/category/chinh-tri">Chính Trị</Link>
                                    <Link to="/category/chuong-trinh-truyen-hinh">Chương Trình Truyền Hình</Link>
                                    <Link to="/category/concert-film">Concert Film</Link>
                                    <Link to="/category/cung-dau">Cung Đấu</Link>
                                    <Link to="/category/cuoi-tuan">Cuối Tuần</Link>
                                    <Link to="/category/cach-mang">Cách Mạng</Link>
                                    <Link to="/category/co-trang">Cổ Trang</Link>
                                    <Link to="/category/co-tich">Cổ Tích</Link>
                                    <Link to="/category/co-dien">Cổ Điển</Link>
                                    <Link to="/category/dc">DC</Link>
                                    <Link to="/category/disney">Disney</Link>
                                    <Link to="/category/gay-can">Gay Cấn</Link>
                                    <Link to="/category/gia-dinh">Gia Đình</Link>
                                    <Link to="/category/giang-sinh">Giáng Sinh</Link>
                                    <Link to="/category/gia-tuong">Giả Tưởng</Link>
                                    <Link to="/category/hoang-cung">Hoàng Cung</Link>
                                    <Link to="/category/hoat-hinh">Hoạt Hình</Link>
                                    <Link to="/category/hai">Hài</Link>
                                    <Link to="/category/hanh-dong">Hành Động</Link>
                                    <Link to="/category/hinh-su">Hình Sự</Link>
                                    <Link to="/category/hoc-duong">Học Đường</Link>
                                    <Link to="/category/khoa-hoc">Khoa Học</Link>
                                    <Link to="/category/kinh-di">Kinh Dị</Link>
                                    <Link to="/category/kinh-dien">Kinh Điển</Link>
                                    <Link to="/category/kich-noi">Kịch Nói</Link>
                                    <Link to="/category/ky-ao">Kỳ Ảo</Link>
                                    <Link to="/category/lgbt">LGBT+</Link>
                                    <Link to="/category/live-action">Live Action</Link>
                                    <Link to="/category/lang-man">Lãng Mạn</Link>
                                    <Link to="/category/lich-su">Lịch Sử</Link>
                                    <Link to="/category/marvel">Marvel</Link>
                                    <Link to="/category/mien-vien-tay">Miền Viễn Tây</Link>
                                    <Link to="/category/nghe-nghiep">Nghề Nghiệp</Link>
                                    <Link to="/category/nguoi-mau">Người Mẫu</Link>
                                    <Link to="/category/nhac-kich">Nhạc Kịch</Link>
                                    <Link to="/category/phieu-luu">Phiêu Lưu</Link>
                                    <Link to="/category/phep-thuat">Phép Thuật</Link>
                                    <Link to="/category/sieu-anh-hung">Siêu Anh Hùng</Link>
                                    <Link to="/category/thieu-nhi">Thiếu Nhi</Link>
                                    <Link to="/category/than-thoai">Thần Thoại</Link>
                                    <Link to="/category/the-thao">Thể Thao</Link>
                                    <Link to="/category/truyen-hinh-thuc-te">Truyền Hình Thực Tế</Link>
                                    <Link to="/category/tuoi-tre">Tuổi Trẻ</Link>
                                    <Link to="/category/tai-lieu">Tài Liệu</Link>
                                    <Link to="/category/tam-ly">Tâm Lý</Link>
                                    <Link to="/category/tinh-cam">Tình Cảm</Link>
                                    <Link to="/category/tap-luyen">Tập Luyện</Link>
                                    <Link to="/category/vien-tuong">Viễn Tưởng</Link>
                                    <Link to="/category/vo-thuat">Võ Thuật</Link>
                                    <Link to="/category/xuyen-khong">Xuyên Không</Link>
                                    <Link to="/category/dau-thuong">Đau Thương</Link>
                                    <Link to="/category/doi-thuong">Đời Thường</Link>
                                    <Link to="/category/am-thuc">Ẩm Thực</Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ===== Quốc gia (dropdown dọc) ===== */}
                    <div
                        className="header__nav-item header__nav-item--dropdown"
                        ref={countryRef}
                    >
                        <button
                            type="button"
                            className="header__nav-btn"
                            onClick={() => {
                                setIsCountryOpen((p) => !p);
                                setIsGenreOpen(false);
                                setIsMoreOpen(false);
                            }}
                        >
                            Quốc gia <i className="fa-solid fa-caret-down"></i>
                        </button>

                        {isCountryOpen && (
                            <div className="header__dropdown">
                                <div className="header__dropdown-list">
                                    <Link to="/country/anh">Anh</Link>
                                    <Link to="/country/canada">Canada</Link>
                                    <Link to="/country/han-quoc">Hàn Quốc</Link>
                                    <Link to="/country/hong-kong">Hồng Kông</Link>
                                    <Link to="/country/my">Mỹ</Link>
                                    <Link to="/country/nhat-ban">Nhật Bản</Link>
                                    <Link to="/country/phap">Pháp</Link>
                                    <Link to="/country/thai-lan">Thái Lan</Link>
                                    <Link to="/country/trung-quoc">Trung Quốc</Link>
                                    <Link to="/country/uc">Úc</Link>
                                    <Link to="/country/dai-loan">Đài Loan</Link>
                                    <Link to="/country/duc">Đức</Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/*<a href="#">Xem Chung</a>*/}

                    {/* ===== Thêm (dropdown dọc nhỏ) ===== */}
                    <div
                        className="header__nav-item header__nav-item--dropdown"
                        ref={moreRef}
                    >
                        <button
                            type="button"
                            className="header__nav-btn"
                            onClick={() => {
                                setIsMoreOpen((p) => !p);
                                setIsGenreOpen(false);
                                setIsCountryOpen(false);
                            }}
                        >
                            Thêm <i className="fa-solid fa-caret-down"></i>
                        </button>

                        {isMoreOpen && (
                            <div className="header__dropdown">
                                <div className="header__dropdown-list">
                                    <a>Lịch chiếu</a>
                                    <a>Chủ đề</a>
                                    <a>Diễn viên</a>
                                </div>
                            </div>
                        )}
                    </div>

                    <span className="header__badge">NEW</span>
                </nav>

                {/* Right */}
                <div className="header__right">
                    {/* ... (Nút chuông thông báo giữ nguyên nếu có) ... */}

                    {/* 👇 LOGIC HIỂN THỊ NÚT THÀNH VIÊN HOẶC AVATAR */}
                    {isUserLoading ? (
                        <div className="header__user-loading">
                            {/* Có thể thay bằng icon spinner nhỏ */}
                            <i className="fa-solid fa-circle-notch fa-spin"></i>
                        </div>
                    ) : !isLoggedIn ? (
                        <button
                            className="btn btn--outline"
                            onClick={() => {
                                setAuthMode("login");
                                setIsAuthOpen(true);
                            }}
                        >
                            Thành viên
                        </button>
                    ) : (
                        /* Đã đăng nhập -> Hiển thị thông tin từ State `user` */
                        <div className="header__user-wrapper" ref={userMenuRef}>
                            <div
                                className="header__user-trigger"
                                onClick={() => setShowUserMenu(!showUserMenu)}
                            >
                                <img
                                    src={user?.avatarUrl || "https://i.pravatar.cc/150?img=3"}
                                    alt="Avatar"
                                    className="header__user-avatar"
                                />
                                <i className={`fa-solid fa-caret-down header__user-caret ${showUserMenu ? 'rotate' : ''}`}></i>
                            </div>

                            {showUserMenu && user && (
                                <div className="header__user-dropdown">
                                    <div className="user-dropdown__info">
                                        <div className="user-dropdown__name">
                                            {/* Ưu tiên hiển thị fullName, nếu không có thì dùng username */}
                                            {user.fullName || user.username}
                                            {/* Check role hoặc vip từ dữ liệu thật */}
                                            {user.role === "admin" && <span onClick={() => navigate('/admin')} className="badge-admin">ADMIN</span>}
                                        </div>
                                        <p className="user-dropdown__sub">
                                            {user.email}
                                        </p>
                                    </div>

                                    {/* Ví dụ hiển thị số dư nếu API trả về */}
                                    {/* <div className="user-dropdown__balance">
                                        ... code hiển thị số dư từ user.balance ...
                                    </div>
                                    */}

                                    <ul className="user-dropdown__menu">
                                        <li><Link to="/user/favorite"><i className="fa-solid fa-heart"></i> Yêu thích</Link></li>
                                        <li><Link to="/user/history"><i className="fa-solid fa-clock-rotate-left"></i> Lịch sử xem</Link></li>
                                        <li><Link to="/user/profile"><i className="fa-solid fa-user"></i> Tài khoản</Link></li>
                                        <li className="menu-divider"></li>
                                        <li onClick={handleLogout}>
                                            <div className="menu-logout">
                                                <i className="fa-solid fa-right-from-bracket"></i> Thoát
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                    {/*{!isLoggedIn ? (*/}
                    {/*    <button*/}
                    {/*        className="btn btn--outline"*/}
                    {/*        onClick={() => {*/}
                    {/*            setAuthMode("login");*/}
                    {/*            setIsAuthOpen(true);*/}
                    {/*        }}*/}
                    {/*    >*/}
                    {/*        Thành viên*/}
                    {/*    </button>*/}
                    {/*) : (*/}
                    {/*    <div className="header__user-wrapper" ref={userMenuRef}>*/}
                    {/*        <div*/}
                    {/*            className="header__user-trigger"*/}
                    {/*            onClick={() => setShowUserMenu(!showUserMenu)}*/}
                    {/*        >*/}
                    {/*            <img*/}
                    {/*                // Dùng user?.avatar nếu BE trả về, nếu không dùng ảnh mock hoặc ảnh mặc định*/}
                    {/*                src={user?.avatar || "https://i.pravatar.cc/150?img=3"}*/}
                    {/*                alt="Avatar"*/}
                    {/*                className="header__user-avatar"*/}
                    {/*            />*/}
                    {/*            <i className={`fa-solid fa-caret-down header__user-caret ${showUserMenu ? 'rotate' : ''}`}></i>*/}
                    {/*        </div>*/}

                    {/*        {showUserMenu && user && ( // Chỉ hiện khi showUserMenu=true và có dữ liệu user*/}
                    {/*            <div className="header__user-dropdown">*/}
                    {/*                /!* Info *!/*/}
                    {/*                <div className="user-dropdown__info">*/}
                    {/*                    <div className="user-dropdown__name">*/}
                    {/*                        {user.name || user.username} /!* Dùng tên thật *!/*/}
                    {/*                        {user.isVip && <i className="fa-solid fa-infinity vip-icon"></i>}*/}
                    {/*                    </div>*/}
                    {/*                    <p className="user-dropdown__sub">*/}
                    {/*                        Nâng cấp tài khoản <strong>QTQ-VIP</strong> để có trải nghiệm đẳng cấp hơn.*/}
                    {/*                    </p>*/}
                    {/*                    <button className="btn-upgrade">*/}
                    {/*                        Nâng cấp ngay <i className="fa-solid fa-chevron-up"></i>*/}
                    {/*                    </button>*/}
                    {/*                </div>*/}

                    {/*                /!* Balance *!/*/}
                    {/*                <div className="user-dropdown__balance">*/}
                    {/*                    <div className="bal-left">*/}
                    {/*                        <i className="fa-solid fa-wallet"></i> Số dư*/}
                    {/*                    </div>*/}
                    {/*                    <div className="bal-right">*/}
                    {/*                        <span className="bal-num">{user.balance || MOCK_USER.balance}</span> /!* Dùng balance thật nếu có *!/*/}
                    {/*                        <span className="coin-icon">R</span>*/}
                    {/*                        <button className="btn-deposit">+ Nạp</button>*/}
                    {/*                    </div>*/}
                    {/*                </div>*/}

                    {/*                /!* Menu List *!/*/}
                    {/*                <ul className="user-dropdown__menu">*/}
                    {/*                    <li><Link to="/user/favorite"><i className="fa-solid fa-heart"></i> Yêu thích</Link></li>*/}
                    {/*                    <li><Link to="/user/history"><i className="fa-solid fa-clock-rotate-left"></i> Lịch sử xem</Link></li>*/}
                    {/*                    <li><Link to="/user/profile"><i className="fa-solid fa-user"></i> Tài khoản</Link></li>*/}
                    {/*                    <li className="menu-divider"></li>*/}
                    {/*                    <li onClick={handleLogout}>*/}
                    {/*                        <div className="menu-logout">*/}
                    {/*                            <i className="fa-solid fa-right-from-bracket"></i> Thoát*/}
                    {/*                        </div>*/}
                    {/*                    </li>*/}
                    {/*                </ul>*/}
                    {/*            </div>*/}
                    {/*        )}*/}
                    {/*    </div>*/}
                    {/*)}*/}
                </div>
            </header>
            <AuthModal
                open={isAuthOpen}
                mode={authMode}
                onClose={() => setIsAuthOpen(false)}
                onSwitchMode={(m) => setAuthMode(m)}
                onLoginSuccess={handleLoginSuccess}
            />
        </>
    );
};

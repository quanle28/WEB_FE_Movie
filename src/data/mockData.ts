// Định nghĩa kiểu dữ liệu cho một bộ phim
export type Movie = {
    id: number;
    title: string;
    subTitle: string;
    poster: string;
    tags: { text: string; color: "blue" | "green" | "gray" | "red" | "yellow" }[];
    type: "phim-le" | "phim-bo";
    genres: string[];
    country: string;
    topics: string[];
    slug: string; // TÊN PHIM TRÊN URL (ví dụ: "khach-san-vuon-xoai")
    videoUrl: string;
    description: string;

    imdb?: string;
    rate?: string;       // T18, T16...
    year?: string;
    duration?: string;

    episodes?: Episode[];

    cast?: Actor[];
    movieLove?: boolean; // Thêm thuộc tính movieLove để biết phim đã được thích hay chưa

};

// Định nghĩa kiểu dữ liệu cho một tập phim (dành cho phim bộ)
export type Episode = {
    id: number;
    title: string; // Tên tập (VD: "Tập 1")
    videoUrl: string; // Link video riêng của tập đó
};

// Định nghĩa kiểu dữ liệu cho một diễn viên
export type Actor = {
    id: number;
    name: string;
    image: string;
    slug: string;
    otherName?: string;
    bio?: string;
    gender?: string;
    dob?: string;
    actorLove?: boolean
};

// THÊM DỮ LIỆU DIỄN VIÊN GIẢ LẬP
export const MOCK_FAVORITE_ACTORS: Actor[] = [
    {
        id: 301,
        name: "Keanu Reeves",
        slug: "keanu-reeves",
        image: "https://i.pravatar.cc/300?img=8",
        gender: "Nam",
        bio: "Nam tài tử Hollywood được yêu mến nhất, nổi tiếng với John Wick và Matrix."
    },
    {
        id: 101,
        name: "Lý Hiện",
        slug: "ly-hien",
        image: "https://i.pravatar.cc/300?img=11",
        gender: "Nam",
        bio: "Nam diễn viên nổi tiếng Trung Quốc..."
    },
    {
        id: 10101,
        name: "Đàm Tùng Vận",
        slug: "dam-tung-van",
        image: "https://i.pravatar.cc/300?img=36",
        gender: "Nữ",
        bio: "Nữ thần thanh xuân vườn trường của màn ảnh Hoa ngữ."
    },
    {
        id: 11401,
        name: "Tom Hiddleston",
        slug: "tom-hiddleston",
        image: "https://i.pravatar.cc/300?img=50",
        gender: "Nam",
        bio: "Diễn viên người Anh, nổi tiếng với vai Loki trong MCU."
    },
    {
        id: 501,
        name: "Oscar Isaac",
        slug: "oscar-isaac",
        image: "https://i.pravatar.cc/300?img=15",
        gender: "Nam",
        bio: "Diễn viên đa tài, tham gia từ Star Wars đến phim nghệ thuật."
    }
];

// THÊM DỮ LIỆU NGƯỜI DÙNG GIẢ LẬP
export const MOCK_USER = {
    id: "user_123",
    name: "Dev Quan",
    avatar: "https://i.pravatar.cc/150?u=devquan",
    isVip: true, // Để hiện icon vô cực
    balance: 0,  // Số dư R
};

// 👇 THÊM DỮ LIỆU USER
export type User = {
    id: number | string;
    name: string;
    email: string;
    avatar: string;
    role: "admin" | "user";
    status: "active" | "banned";
    joinDate: string;
    balance: number;
    isVip: boolean;
};

export const MOCK_ALL_USERS: User[] = [
    {
        id: 1, name: "Dev Quan", email: "quandev822004@gmail.com",
        avatar: "https://i.pravatar.cc/150?u=devquan",
        role: "admin", status: "active", joinDate: "2024-01-15", balance: 1000, isVip: true
    },
    {
        id: 2, name: "Nguyễn Văn A", email: "userA@gmail.com",
        avatar: "https://i.pravatar.cc/150?u=a",
        role: "user", status: "active", joinDate: "2024-02-20", balance: 0, isVip: false
    },
    {
        id: 3, name: "Trần Thị B", email: "b_tran@yahoo.com",
        avatar: "https://i.pravatar.cc/150?u=b",
        role: "user", status: "banned", joinDate: "2024-03-10", balance: 50, isVip: false
    },
    {
        id: 4, name: "Le C", email: "c_le@gmail.com",
        avatar: "https://i.pravatar.cc/150?u=c",
        role: "user", status: "active", joinDate: "2024-03-12", balance: 200, isVip: true
    },
];

// 👇 DỮ LIỆU THỐNG KÊ GIẢ
export const MOCK_STATS = {
    totalMovies: 1250,
    totalUsers: 3400,
    totalViews: "1.2M",
    revenue: "15.4M", // Doanh thu giả định (VND hoặc Coin)

    // Dữ liệu biểu đồ (7 tháng gần nhất)
    monthlyGrowth: [
        { name: 'Tháng 1', users: 600, views: 2400 },
        { name: 'Tháng 2', users: 500, views: 1398 },
        { name: 'Tháng 3', users: 400, views: 9800 },
        { name: 'Tháng 4', users: 478, views: 3908 },
        { name: 'Tháng 5', users: 389, views: 4800 },
        { name: 'Tháng 6', users: 439, views: 3800 },
        { name: 'Tháng 7', users: 549, views: 4300 },
    ],

    // Top phim xem nhiều
    topMovies: [
        { title: "Đào, Phở và Piano", views: 12000 },
        { title: "Mai", views: 9800 },
        { title: "Gặp lại chị bầu", views: 8500 },
        { title: "Quỷ Cẩu", views: 7200 },
    ]
};

// Định nghĩa kiểu dữ liệu cho bộ lọc
export type FilterState = {
    country: string;
    type: string;
    rating: string;
    genre: string;
    quality: string;
    year: string;
    sort: string;
};

// Dữ liệu mẫu cho các tùy chọn (Bạn có thể mở rộng thêm)
export const FILTER_DATA = {
    countries: [
        { label: "Tất cả", value: "all" },
        { label: "Anh", value: "anh" },
        { label: "Canada", value: "canada" },
        { label: "Hàn Quốc", value: "han-quoc" },
        { label: "Hồng Kông", value: "hong-kong" },
        { label: "Mỹ", value: "my" },
        { label: "Nhật Bản", value: "nhat-ban" },
        { label: "Pháp", value: "phap" },
        { label: "Thái Lan", value: "thai-lan" },
        { label: "Trung Quốc", value: "trung-quoc" },
        { label: "Úc", value: "uc" },
        { label: "Đài Loan", value: "dai-loan" },
        { label: "Đức", value: "duc" },
    ],
    types: [
        { label: "Tất cả", value: "all" },
        { label: "Phim lẻ", value: "phim-le" },
        { label: "Phim bộ", value: "phim-bo" },
    ],
    ratings: [
        { label: "Tất cả", value: "all" },
        { label: "P (Mọi lứa tuổi)", value: "P" },
        { label: "K (Dưới 13 tuổi)", value: "K" },
        { label: "T13 (13 tuổi trở lên)", value: "T13" },
        { label: "T16 (16 tuổi trở lên)", value: "T16" },
        { label: "T18 (18 tuổi trở lên)", value: "T18" },
    ],
    genres: [
        { label: "Tất cả", value: "all" },
        { label: "Anime", value: "anime" },
        { label: "Bí Ẩn", value: "bi-an" },
        { label: "Chiến Tranh", value: "chien-tranh" },
        { label: "Chính Kịch", value: "chinh-kich" },
        { label: "Hành Động", value: "hanh-dong" },
        { label: "Kinh Dị", value: "kinh-di" },
        { label: "Tình Cảm", value: "tinh-cam" },
        { label: "Viễn Tưởng", value: "vien-tuong" },
        // ... thêm các thể loại khác
    ],
    qualities: [
        { label: "Tất cả", value: "all" },
        { label: "Phụ đề", value: "phu-de" },
        { label: "Lồng tiếng", value: "long-tieng" },
        { label: "Thuyết minh", value: "thuyet-minh" },
    ],
    years: [
        { label: "Tất cả", value: "all" },
        { label: "2025", value: "2025" },
        { label: "2024", value: "2024" },
        { label: "2023", value: "2023" },
        { label: "2022", value: "2022" },
        { label: "2021", value: "2021" },
        { label: "2020", value: "2020" },
    ],
    sorts: [
        { label: "Mới nhất", value: "newest" },
        { label: "Mới cập nhật", value: "updated" },
        { label: "Điểm IMDb", value: "imdb" },
        { label: "Lượt xem", value: "views" },
    ]
};

// THÊM DỮ LIỆU PHIM GIẢ LẬP
export const MOCK_ALL_MOVIES: Movie[] = [
    // phim lẻ
    {
        id: 1,
        title: "Tiểu Yêu Quái Núi Lãng Lãng",
        subtitle: "Nobody",
        poster: "https://static.nutscdn.com/vimg/1920-0/d866207ebfaa9922ade2dd77a2951171.jpg",
        imdb: "7.8",
        rate: "K",
        year: "2025",
        duration: "1h 58m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["chinh-kich", "chieu-rap", "hai","hoat-hinh", "vien-tuong"],
        country: "trung-quoc",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "tieu-yeu-quai-nui-lang-lang",
        videoUrl: "https://vip.opstream90.com/share/e52c9599ea82e008745896110ba2804a",
        cast: [
            {
                id: 101, name: "Lý Hiện", slug: "ly-hien",
                image: "https://i.pravatar.cc/300?img=11", gender: "Nam",
                bio: "Nam diễn viên nổi tiếng Trung Quốc..."
            },
            {
                id: 102, name: "Trần Lập Nông", slug: "tran-lap-nong",
                image: "https://i.pravatar.cc/300?img=12", gender: "Nam"
            }
        ],
        description: "Bộ phim xoay quanh hành trình kỳ quái của bốn tiểu yêu thuộc tầng lớp thấp kém: yêu lợn, tinh cóc, tinh chồn vàng và quái tinh tinh. Vì đắc tội với Sơn Đại Vương, chúng phải rời bỏ núi Lãng Lãng, cải trang thành thầy trò Đường Tăng lên đường thỉnh kinh..."
    },

    {
        id: 2,
        title: "PHỎNG VẤN SÁT NHÂN",
        subtitle: "Murderer Report",
        poster: "https://static.nutscdn.com/vimg/1920-0/3c16e73b8dfcdc05592ca01a370fb957.jpg",
        imdb: "6.9",
        rate: "T18",
        year: "2025",
        duration: "1h 48m",
        tags: [
            { text: "L.Tiếng", color: "blue" },
            { text: "T.Minh", color: "green" },
        ],
        type: "phim-le",
        genres: ["chinh-kich", "chieu-rap", "gay-can","bi-an","tam-ly"],
        country: "han-quoc",
        topics: [],
        slug: "phong-van-sat-nhan",
        videoUrl: "https://vip.opstream10.com/share/6b998835b626af9fd58e2c3521628217",
        cast: [
            {
                id: 201, name: "Cho Yeo-jeong", slug: "cho-yeo-jeong",
                image: "https://i.pravatar.cc/300?img=5", gender: "Nữ", dob: "10/02/1981",
                bio: "Nữ diễn viên Hàn Quốc nổi tiếng với phim Ký Sinh Trùng."
            },
            {
                id: 202, name: "Jung Sung-il", slug: "jung-sung-il",
                image: "https://i.pravatar.cc/300?img=3", gender: "Nam"
            }
        ],
        description: "Baek Sun-ju (CHO Yeo-jeong) – một nữ phóng viên đang tuyệt vọng tìm kiếm một tin độc quyền, nhận được lời đề nghị phỏng vấn rùng rợn từ bác sĩ tâm thần Lee Young-hoon."
    },
    {
        id: 3,
        title: "VẬN MAY",
        subtitle: "Good Fortune",
        poster: "https://static.nutscdn.com/vimg/1920-0/d4b0a9dd47a0bf99a8ec3604ffd43f8e.webp",
        imdb: "6.6",
        rate: "T16",
        year: "2025",
        duration: "1h 38m",
        tags: [
            { text: "L.Tiếng", color: "blue" },
            { text: "T.Minh", color: "green" },
        ],
        type: "phim-le",
        genres: ["hanh-dong", "chieu-rap","hai", "ky-ao","vien-tuong"],
        country: "my",
        topics: [],
        slug: "van-may",
        videoUrl: "https://vip.opstream90.com/share/8f3f311cc38b1c4ec1c8efe173a94845",
        cast: [
            {
                id: 301, name: "Keanu Reeves", slug: "keanu-reeves",
                image: "https://i.pravatar.cc/300?img=8", gender: "Nam",
                bio: "Nam tài tử Hollywood được yêu mến nhất."
            },
            {
                id: 302, name: "Seth Rogen", slug: "seth-rogen",
                image: "https://i.pravatar.cc/300?img=7", gender: "Nam"
            }
        ],
        description: "Gabriel, một thiên thần thừa lòng tốt nhưng thiếu kỹ năng, tự dưng đi can thiệp vào cuộc sống của một anh nhân viên thời vụ."
    },
    {
        id: 4,
        title: "ĐIỆN THOẠI ĐEN 2",
        subtitle: "Black Phone 2",
        poster: "https://static.nutscdn.com/vimg/1920-0/61a62c3c015f5729b3167426a7ccea52.webp",
        imdb: "6.3",
        rate: "T18",
        year: "2025",
        duration: "1h 54m",
        tags: [
            { text: "L.Tiếng", color: "blue" },
            { text: "T.Minh", color: "green" },
        ],
        type: "phim-le",
        genres: ["chieu-rap","gay-can","kinh-di","tam-ly"],
        country: "my",
        topics: [],
        slug: "dien-thoai-den-2",
        videoUrl: "https://vip.opstream90.com/share/cef21a66d373d6285f35519d5260c676",
        cast: [
            {
                id: 401, name: "Ethan Hawke", slug: "ethan-hawke",
                image: "https://i.pravatar.cc/300?img=13", gender: "Nam"
            },
            {
                id: 402, name: "Mason Thames", slug: "mason-thames",
                image: "https://i.pravatar.cc/300?img=14", gender: "Nam"
            }
        ],
        description: "Bốn năm trước, Finn khi mới 13 tuổi đã giết chết kẻ bắt cóc mình và trốn thoát thành công. Nhưng cái ác thực sự không chết đi..."
    },

    {
        id: 5,
        title: "Frankenstein",
        subtitle: "Frankenstein",
        poster: "https://static.nutscdn.com/vimg/1920-0/4ece4ddeb774cc1dd381d85add312775.jpg", // Dùng ảnh thumb làm poster
        imdb: "7.6",
        rate: "T18",
        year: "2025",
        duration: "2h 30m",
        tags: [
            { text: "L.Tiếng", color: "blue" },
            { text: "T.Minh", color: "green" },
        ],
        type: "phim-le",
        genres: ["kinh-di", "co-dien", "khoa-hoc", "ky-ao","vien-tuong","chuyen-the"],
        country: "my",
        topics: ["quai-vat"],
        slug: "frankenstein",
        videoUrl: "https://vip.opstream90.com/share/170821fbe11a68684fba8a7ef705d2e9",
        cast: [
            {
                id: 501, name: "Oscar Isaac", slug: "oscar-isaac",
                image: "https://i.pravatar.cc/300?img=15", gender: "Nam"
            },
            {
                id: 502, name: "Mia Goth", slug: "mia-goth",
                image: "https://i.pravatar.cc/300?img=16", gender: "Nữ"
            }
        ],
        description: "Đạo diễn đoạt giải Oscar Guillermo del Toro tái hiện câu chuyện kinh điển của Mary Shelley về một nhà khoa học lỗi lạc và tạo vật ma tham vọng quái dị của anh tạo ra."
    },

    {
        id: 6,
        title: "Dracula: Quỷ Dữ Thức Tỉnh",
        subtitle: "Dracula: Voyage of the Demeter",
        poster: "https://ophim17.cc/_next/image?url=https%3A%2F%2Fimg.ophim.live%2Fuploads%2Fmovies%2Fdracula-quy-du-thuc-tinh-thumb.jpg&w=1920&q=75",
        imdb: "6.1",
        rate: "T18",
        year: "2023",
        duration: "1h 58m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["chinh-kich", "chieu-rap", "kinh-di","tinh-cam", "co-dien", "ky-ao", "lang-man", "vien-tuong"],
        country: "phap",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "dracula-quy-du-thuc-tinh",
        videoUrl: "https://vip.opstream13.com/share/23ce1851341ec1fa9e0c259de10bf87c",
        cast: [
            {
                id: 601, name: "Corey Hawkins", slug: "corey-hawkins",
                image: "https://i.pravatar.cc/300?img=17", gender: "Nam"
            },
            {
                id: 602, name: "Aisling Franciosi", slug: "aisling-franciosi",
                image: "https://i.pravatar.cc/300?img=18", gender: "Nữ"
            }
        ],
        description: "Một đoàn thủy thủ tham gia vào nhiệm vụ vận chuyển một “đơn hàng” bí ẩn từ Carpathia đến London trên con tàu Demeter huyền thoại. Hải trình tưởng chừng như đơn giản thế nhưng lại ẩn chứa một cơn ác mộng kinh hoàng khi “đơn hàng” họ vận chuyển đang dần thức tỉnh."
    },

    {
        id: 7,
        title: "Dùng Bữa Cùng Nhà Kapoor",
        subtitle: "Dining with the Kapoors",
        poster: "https://static.nutscdn.com/vimg/300-0/9c18a83bea7d329cd3c074de73e242ec.jpg",
        imdb: "6.0",
        rate: "T13",
        year: "2025",
        duration: "1h 10m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["tai-lieu", "truyen-hinh-thuc-te", "am-thuc"],
        country: "an-do",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "dung-bua-cung-nha-kapoor",
        videoUrl: "https://vip.opstream90.com/share/abfd676ad3a01f1e8860fecff9f5b8e0",
        cast: [
            {
                id: 701, name: "Ranbir Kapoor", slug: "ranbir-kapoor",
                image: "https://i.pravatar.cc/300?img=19", gender: "Nam"
            },
            {
                id: 702, name: "Kareena Kapoor", slug: "kareena-kapoor",
                image: "https://i.pravatar.cc/300?img=20", gender: "Nữ"
            }
        ],
        description: "Tác phẩm đặc biệt này mang đến góc nhìn hiếm hoi về gia đình Kapoor, gia tộc đầu tiên của điện ảnh Hindi, trong một buổi chiều trò chuyện, hoài niệm và thưởng thức món ngon tự làm."
    },

    {
        id: 8,
        title: "Rắc Rối Sâm Panh",
        subtitle: "Champagne Problems",
        poster: "https://static.nutscdn.com/vimg/300-0/74ed80d28214e2970163904ddc6bd493.jpg",
        imdb: "6.1",
        rate: "T13",
        year: "2025",
        duration: "1h 20m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["tinh-cam", "gian-sinh", "hai", "lang-man"],
        country: "my",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "rac-roi-sam-panh",
        videoUrl: "https://vip.opstream90.com/share/8a42fb391ac55add6aac8811ffaea5f5",
        cast: [
            {
                id: 801, name: "Minka Kelly", slug: "minka-kelly",
                image: "https://i.pravatar.cc/300?img=21", gender: "Nữ"
            },
            {
                id: 802, name: "Thomas Mann", slug: "thomas-mann",
                image: "https://i.pravatar.cc/300?img=22", gender: "Nam"
            }
        ],
        description: "Một giám đốc điều hành người Mỹ đầy nhiệt huyết đến Paris với quyết tâm mua lại một thương hiệu sâm panh trước Giáng sinh – rồi vô tình phải lòng người thừa kế đế chế sâm panh đó."
    },

    {
        id: 9,
        title: "Ranh Giới Điên Loạn",
        subtitle: "The Follies",
        poster: "https://static.nutscdn.com/vimg/300-0/e1d15c5d6f85fc01c530e3fbd163ab96.jpg",
        imdb: "5.7",
        rate: "T18",
        year: "2025",
        duration: "2h 01m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["chinh-kich", "gay-can", "bi-an", "tam-ly"],
        country: "mexico",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "ranh-gioi-dien-loan",
        videoUrl: "https://vip.opstream90.com/share/920dcd7a5a8e7d5cafb7ae27f3783966",
        cast: [
            {
                id: 901, name: "Cassandra Ciangherotti", slug: "cassandra-ciangherotti",
                image: "https://i.pravatar.cc/300?img=23", gender: "Nữ"
            }
        ],
        description: "Sáu người phụ nữ gắn bó với nhau nhờ một \"người bạn\" chung – sự điên rồ. Nó ghé thăm từng người, thúc đẩy họ nhìn thấu thực tại, đưa ra quyết định táo bạo và thay đổi cuộc đời."
    },

    {
        id: 10,
        title: "Tee Yai: Tính Bản Ác",
        subtitle: "Tee Yai: Born to Be Bad",
        poster: "https://static.nutscdn.com/vimg/300-0/23d0cdc2c8e401b90c7b8a8659b8539c.jpg",
        imdb: "5.4",
        rate: "T18",
        year: "2025",
        duration: "1h 57m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["chinh-kich", "hanh-dong", "hinh-su", "co-dien"],
        country: "thai-lan",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "tee-yai-tinh-ban-ac",
        videoUrl: "https://vip.opstream90.com/share/537442dc2f31b1311163fef609949f9c",
        cast: [
            {
                id: 1001, name: "Somchai Kemglad", slug: "somchai-kemglad",
                image: "https://i.pravatar.cc/300?img=24", gender: "Nam"
            }
        ],
        description: "Những năm 1980 ở Bangkok, một tên trộm xảo quyệt thực hiện hàng loạt vụ trộm táo bạo, khiến chính quyền và công chúng hoang mang – cho đến khi một cảnh sát quyết tâm hạ bệ hắn.\n"
    },

    {
        id: 11,
        title: "Kế Hoạch Bảo Vệ Gia Đình 2",
        subtitle: "The Family Plan 2",
        poster: "https://static.nutscdn.com/vimg/300-0/9f4cb81a46e0c11b8c49e4567a03713b.jpg",
        imdb: "5.6",
        rate: "T13",
        year: "2025",
        duration: "1h 46m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["hanh-dong", "gia-dinh", "giang-sinh", "doi-thuong", "hai"],
        country: "my",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "ke-hoach-bao-ve-gia-dinh-2",
        videoUrl: "https://vip.opstream17.com/share/e5e6f613e0f47002b64008d6c502fe54",
        cast: [
            {
                id: 1101, name: "Mark Wahlberg", slug: "mark-wahlberg",
                image: "https://i.pravatar.cc/300?img=25", gender: "Nam"
            },
            {
                id: 1102, name: "Michelle Monaghan", slug: "michelle-monaghan",
                image: "https://i.pravatar.cc/300?img=26", gender: "Nữ"
            }
        ],
        description: "Giờ đây, khi những tháng ngày làm sát thủ đã lùi vào quá khứ, Dan chỉ muốn có khoảng thời gian ý nghĩa bên các con vào dịp Giáng sinh. Nhưng khi biết con gái mình có dự định riêng, anh liền đặt một chuyến đi gia đình đến London, vô tình đặt cả nhà vào tầm ngắm của một kẻ thù bất ngờ.\n"
    },

    {
        id: 12,
        title: "Khách Sạn Vườn Xoài",
        subtitle: "Mango",
        poster: "https://static.nutscdn.com/vimg/300-0/3ee4772621c3a38ef6efb6a239bd090b.jpg",
        imdb: "5.7",
        rate: "T16",
        year: "2025",
        duration: "1h 20m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["chinh-kich", "tinh-cam", "tam-ly", "lang-man"],
        country: "dan-mach",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "khach-san-vuon-xoai",
        videoUrl: "https://vip.opstream90.com/share/39ba1389e2930ff24e3101741c9009ea",
        cast: [
            {
                id: 1201, name: "Josephine Park", slug: "josephine-park",
                image: "https://i.pravatar.cc/300?img=27", gender: "Nữ"
            },
            {
                id: 1202, name: "Dar Salim", slug: "dar-salim",
                image: "https://i.pravatar.cc/300?img=28", gender: "Nam"
            }
        ],
        description: "Một quản lý khách sạn tham vọng cùng cô con gái miễn cưỡng của mình đi đến Málaga. Tại đó, họ tìm thấy điều họ hằng khao khát trong vườn xoài thanh bình của một người nông dân.\n"
    },

    {
        id: 13,
        title: "Cuộc Phiêu Lưu Trong Giấc Mộng",
        subtitle: "In Your Dreams",
        poster: "https://static.nutscdn.com/vimg/300-0/21ef81e8096918ce76d47f372d367172.jpg",
        imdb: "6.5",
        rate: "K",
        year: "2025",
        duration: "1h 31m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["gia-dinh", "thieu-nhi", "hai", "hoat-hinh", "vien-tuong", "phieu-luu"],
        country: "my",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "cuoc-phieu-luu-trong-giac-mong",
        videoUrl: "https://vip.opstream90.com/share/82aa639f39ebbc1bb4a396eeef74ca6b",
        cast: [
            {
                id: 1301, name: "Simu Liu", slug: "simu-liu",
                image: "https://i.pravatar.cc/300?img=29", gender: "Nam"
            }
        ],
        description: "Bộ đôi chị gái và em trai nọ phiêu lưu khắp vùng đất siêu quái đản trong mơ để thỉnh cầu Người Cát ban cho họ một gia đình hoàn hảo.\n"
    },

    {
        id: 14,
        title: "Thị Trấn Baramulla",
        subtitle: "Baramulla",
        poster: "https://static.nutscdn.com/vimg/300-0/70b005f1011f692f90ed0805900ccb0b.jpg",
        imdb: "7.0",
        rate: "T16",
        year: "2025",
        duration: "2h 00m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["kinh-di", "tam-ly", "vien-tuong"],
        country: "an-do",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "thi-tran-baramulla",
        videoUrl: "https://vip.opstream90.com/share/a2a7902052d85a18a7b564d8872f1ff6",
        cast: [
            {
                id: 1401, name: "Manav Kaul", slug: "manav-kaul",
                image: "https://i.pravatar.cc/300?img=30", gender: "Nam"
            }
        ],
        description: "Điều tra về vụ bắt cóc trẻ em, viên cảnh sát nọ lật mở những bí mật rùng rợn khi hàng loạt sự kiện siêu nhiên đe dọa gia đình anh và thị trấn yên bình Baramulla.\n"
    },

    {
        id: 15,
        title: "Giấc Mơ Xe Lửa",
        subtitle: "Train Dreams",
        poster: "https://static.nutscdn.com/vimg/300-0/5cdb1c41b1d14c375f1fd5b42601e0f3.jpg",
        imdb: "7.6",
        rate: "T16",
        year: "2025",
        duration: "1h 42m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["chinh-kich", "chinh-luan", "co-dien", "tam-ly"],
        country: "my",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "giac-mo-xe-lua",
        videoUrl: "https://vip.opstream90.com/share/e7fe8c27f5a7ad85187a9a17758e7043",
        cast: [
            {
                id: 1501, name: "Joel Edgerton", slug: "joel-edgerton",
                image: "https://i.pravatar.cc/300?img=31", gender: "Nam"
            },
            {
                id: 1502, name: "Felicity Jones", slug: "felicity-jones",
                image: "https://i.pravatar.cc/300?img=32", gender: "Nữ"
            }
        ],
        description: "Một phu đốn gỗ có cuộc đời thanh tao và bình dị khi anh trải qua tình yêu và mất mát trong thời đại có nhiều thay đổi to lớn ở nước Mỹ đầu thế kỷ 20.\n"
    },

    {
        id: 16,
        title: "Con Trai của Ngàn Người Cha",
        subtitle: "The Son of a Thousand Men",
        poster: "https://static.nutscdn.com/vimg/300-0/45bb9c6345c8bf4eaf50178756bb2270.jpg",
        imdb: "7.3",
        rate: "T16",
        year: "2025",
        duration: "1h 30m",
        tags: [{ text: "L.Tiếng", color: "blue" }],
        type: "phim-le",
        genres: ["chinh-kich", "gay-can", "gia-dinh", "tam-ly", "chuyen-the"],
        country: "brazil",
        topics: ["marvel", "keo-ly-slayyy","sitcom", "4k","long-tieng-cuc-manh", "dinh-noc", "xuyen-khong", "9x", "co-trang", "tham-vong", "chua-lanh", "phu-thuy"], //  Thêm chủ đề
        slug: "con-trai-cua-ngan-nguoi-cha",
        videoUrl: "https://vip.opstream90.com/share/4fea1a6421a72296a12cd7898b93858e",
        cast: [
            {
                id: 1601, name: "Rodrigo Santoro", slug: "rodrigo-santoro",
                image: "https://i.pravatar.cc/300?img=33", gender: "Nam"
            }
        ],
        description: "Ở một ngôi làng nhỏ, ngư dân cô đơn nọ khao khát có một đứa con trai rồi bị thứ ánh sáng siêu nhiên thu hút, kết nối anh với những người khác và bí mật chôn giấu từ lâu của họ.\n"
    },


    // Phim Bộ
    {
        id: 100,
        title: "Biệt Đội Nhà Bên",
        subtitle: "Heroes Next Door",
        poster: "https://static.nutscdn.com/vimg/300-0/f2312c42a52d5aa98db0e7443f0ce548.jpg",
        imdb: "6.3",
        rate: "T18",
        year: "2025",
        duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo", //
        genres: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"], //
        country: "anh",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "biet-doi-nha-ben", //
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10001, name: "Yoon Kye-sang", slug: "yoon-kye-sang",
                image: "https://i.pravatar.cc/300?img=34", gender: "Nam"
            },
            {
                id: 10002, name: "Kim Ji-hyun", slug: "kim-ji-hyun",
                image: "https://i.pravatar.cc/300?img=35", gender: "Nữ"
            }
        ],
        description: "\"Heroes Next Door - Biệt Đội Nhà Bên\" là phim hài về cựu lính đặc nhiệm Choi Kang (Yoon Kye Sang đóng), cựu thành viên đơn vị chống khủng bố Kwak Byeong Nam (Jin Sun Kyu) cùng các hàng xóm như bà chủ siêu thị Jung Nam Yeon (Kim Ji Hyun), giám đốc trung tâm huấn luyện võ thuật Lee Yong Hee (Go Gyu Pil) và sinh viên kỹ thuật Park Jung Hwan (Lee Jung Ha) chiến đấu bảo vệ gia đình và khu phố mình sinh sống.",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/d91eef84694cd9a010815de5851b4be9"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/45ebd93b65d907b7f84545b9aed9af8f"
            },
        ]
    },

    {
        id: 101,
        title: "Thành Phố Nhảy Múa",
        subtitle: "Second Chance Romance",
        poster: "https://static.nutscdn.com/vimg/300-0/f3518f2de87af9ba6852cd8c78d9367d.jpeg",
        imdb: "6.3",
        rate: "T13",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo", //
        genres: ["chinh-kich", "tinh-cam", "tam-ly", "lang-man"], //
        country: "trung-quoc",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "thanh-pho-nhay-mua", //
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10101, name: "Đàm Tùng Vận", slug: "dam-tung-van",
                image: "https://i.pravatar.cc/300?img=36", gender: "Nữ"
            },
            {
                id: 10102, name: "Hứa Khải", slug: "hua-khai",
                image: "https://i.pravatar.cc/300?img=37", gender: "Nam"
            }
        ],
        description: "Nghệ sĩ múa ba lê đã giải nghệ Đàm Tư Đình trở về nước với mong muốn nối lại tình xưa với Phong Duệ - người yêu mà năm xưa cô từng buộc phải rời bỏ. Thế nhưng, những hiểu lầm trong quá khứ đã dựng nên một bức tường ngăn cách giữa hai người. Sự xuất hiện trở lại của cô khiến cuộc sống nề nếp của ông bố đơn thân Phong Duệ hoàn toàn bị đảo lộn. Trong khi đó, bên cạnh Đàm Tư Đình lại luôn có sự hiện diện của một người đàn ông đã âm thầm yêu cô suốt một thập kỷ. Dù Đàm Tư Đình và Phong Duệ cố gắng né tránh nhau, nhưng định mệnh vẫn cứ xô đẩy họ về phía nhau, khiến cả hai mắc kẹt trong vòng xoáy cuồng quay của tình yêu và những dằn vặt khôn nguôi.",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream12.com/share/5813e9d052631ab78e26d6c5ca31202d"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream12.com/share/aedd87de3760230b3c1e74e37b875a38"
            },
        ]
    },

    {
        id: 102,
        title: "Vọng Âm Nghiêng Ngả",
        subtitle: "The Crystal Cuckoo",
        poster: "https://static.nutscdn.com/vimg/300-0/8ef65f81a20212e836ca60404338cf21.jpg",
        imdb: "6.5",
        rate: "T18",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo", //
        genres: ["chinh-kich", "bi-an", "tam-ly", "chuyen-the"], //
        country: "tay-ban-nha",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "vong-am-nghieng-nga", //
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10201, name: "Aura Garrido", slug: "aura-garrido",
                image: "https://i.pravatar.cc/300?img=38", gender: "Nữ"
            }
        ],
        description: "Muốn biết thêm về người hiến tim cho mình, vị bác sĩ trẻ nọ đến một ngôi làng miền núi. Cộng đồng nhỏ ấy đã nhiều thập kỷ chìm trong bi kịch bí ẩn.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/512b64c840510a6f1f1d01c98b010148"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/5edbb88e4a0768a67fc6804f9d2b7944"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/5f9449ba01fb3bf921996d83dd46e9de"
            },
            {
                id: 4,
                title: "Tập 4",
                videoUrl: "https://vip.opstream90.com/share/f30daccec8daeda7e4adba492c474276"
            },
            {
                id: 5,
                title: "Tập 5",
                videoUrl: "https://vip.opstream90.com/share/824c121add38289730a196fff2102e1d"
            },
            {
                id: 6,
                title: "Tập 6",
                videoUrl: "https://vip.opstream90.com/share/66637b9fbf69eec9ed685f6d3c86a072"
            },
        ]
    },

    {
        id: 103,
        title: "Bí Quyết Trúng Số",
        subtitle: "How to Win the Lottery",
        poster: "https://static.nutscdn.com/vimg/300-0/682bfa58f4094e30a9e31b6344f32f34.jpg",
        imdb: "6.3",
        rate: "T16",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo", //
        genres: ["chinh-kich", "hanh-dong", "hai"], //
        country: "mexico",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "bi-quyet-trung-so", //
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10301, name: "Memo Villegas", slug: "memo-villegas",
                image: "https://i.pravatar.cc/300?img=39", gender: "Nam"
            }
        ],
        description: "Một người đàn ông bình thường, đang gặp khó khăn tài chính, tập hợp một nhóm kẻ lép vế để liều lĩnh đánh cắp giải độc đắc xổ số ngay trên sóng truyền hình trực tiếp.",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/4ec31eeaba1b784b650382236495532d"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/df1b3e0f19db0479029d201662517318"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/991675ef521cb2089cccd6a852f72cac"
            },
        ]
    },

    {
        id: 104,
        title: "Ikusagami: Chiến Thần Samurai",
        subtitle: "Last Samurai Standing",
        poster: "https://static.nutscdn.com/vimg/300-0/8520393827b131407abd137e48e4e3ff.jpg",
        imdb: "7.6",
        rate: "T18",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo", //
        genres: ["chinh-kich", "hanh-dong", "live-action", "co-trang", "lich-su", "chuyen-the", "phieu-luu"], //
        country: "nhat-ban",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "ikusagami-chien-than-samurai", //
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10401, name: "Junichi Okada", slug: "junichi-okada",
                image: "https://i.pravatar.cc/300?img=40", gender: "Nam"
            }
        ],
        description: "Đầu thời kỳ Minh Trị, Shujiro, từng được biết đến là một samurai bất bại, quyết định tham gia trò chơi sinh tồn chết chóc để cứu gia đình và dân làng.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/7ad874c1df47197ed606592e1a07c230"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/cef683681c0db9c2e21e705976d1c886"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/645d8981d8d3547c17119dda7d6c057a"
            },
        ]
    },

    {
        id: 105,
        title: "Con Thú Trong Tôi",
        subtitle: "The Beast in Me",
        poster: "https://static.nutscdn.com/vimg/300-0/85de70aca37d2e26dd130b1d7bac2473.jpg",
        imdb: "7.5",
        rate: "T18",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo", //
        genres: ["chinh-kich", "gay-can", "bi-an", "tam-ly"],
        country: "my",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "con-thu-trong-toi", //
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10501, name: "Claire Danes", slug: "claire-danes",
                image: "https://i.pravatar.cc/300?img=41", gender: "Nữ"
            }
        ],
        description: "Một tác giả nổi tiếng bị cuốn vào trò đấu trí hiểm độc với người hàng xóm giàu có và quyền lực mới chuyển đến – kẻ có thể là một sát nhân.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/d222914df5cdfd8a9196059965eaa352"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/63cf8ae5aa08cb59818f341fefa94618"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/23fb42c7ddc1017599541a953efb68bb"
            },
        ]
    },

    {
        id: 106,
        title: "Nụ Hôn Bùng Nổ",
        subtitle: "Dynamite Kiss",
        poster: "https://static.nutscdn.com/vimg/300-0/409d5f3cb7aca8a560138fe075d88661.jpg",
        imdb: "8.3",
        rate: "T16",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "tinh-cam", "doi-thuong", "hai", "lang-man"],
        country: "han-quoc",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "nu-hon-bung-no",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10601, name: "Ahn Hyo-seop", slug: "ahn-hyo-seop",
                image: "https://i.pravatar.cc/300?img=42", gender: "Nam"
            }
        ],
        description: "Mối tình nồng cháy ở Jeju kết thúc chóng vánh, nhưng rồi định mệnh đưa chàng thừa kế và cô gái ấy gặp lại nhau khi cô gia nhập công ty anh dưới thân phận một bà mẹ đã kết hôn.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/5d62cc5dde712d7c31f35cd30b15439c"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/8c55f710dea335821c0884d990c62b77"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/dd5f1fd8442d4ba6b35dd13c9db44343"
            },
        ]
    },

    {
        id: 107,
        title: "Bà Trùm Tạp Chí Người Lớn",
        subtitle: "Mrs Playmen",
        poster: "https://static.nutscdn.com/vimg/300-0/14d9d15f8480577bba9a6e93edd513c0.jpg",
        imdb: "6.3",
        rate: "T18",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "co-dien", "tam-ly", "nghe-nghiep", "chuyen-the"],
        country: "italia",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "ba-trum-tap-chi-nguoi-lon",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10701, name: "Matilda De Angelis", slug: "matilda-de-angelis",
                image: "https://i.pravatar.cc/300?img=43", gender: "Nữ"
            }
        ],
        description: "Bị chồng phản bội, một người phụ nữ phải đứng ra điều hành một tạp chí khiêu dâm – biểu tượng giải phóng phụ nữ ở Rome thập niên 70. Loạt phim lấy cảm hứng từ sự kiện có thật.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/75e1fde950f70229d6daa97a83587856"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/e6fb52c108655e3dbb47bfeccce12131"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/37af59b4a68791992c064eefe4a1c94d"
            },
        ]
    },

    {
        id: 108,
        title: "Đời Chỉ Sống Một Lần",
        subtitle: "Don't Call Me Ma'am",
        poster: "https://ophim17.cc/_next/image?url=https%3A%2F%2Fimg.ophim.live%2Fuploads%2Fmovies%2Fcai-gia-cua-loi-thu-toi-thumb.jpg&w=1920&q=75",
        imdb: "6.3",
        rate: "T13",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "gia-dinh", "doi-thuong", "hai", "tam-ly", "nghe-nghiep"],
        country: "han-quoc",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "doi-chi-song-mot-lan",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10801, name: "Kim Hee-sun", slug: "kim-hee-sun",
                image: "https://i.pravatar.cc/300?img=44", gender: "Nữ"
            }
        ],
        description: "Câu chuyện về ba người bạn 41 tuổi. Cho Na Jeong (Kim Hee Sun) từng là người dẫn chương trình mua sắm tại nhà trên truyền hình và kiếm được hàng trăm triệu won từ công việc của mình. Giờ đây, cô là một bà nội trợ toàn thời gian và là mẹ của hai cậu con trai. Cô cố gắng quay trở lại với công việc với mức lương cao ngất ngưởng mà cô từng có. Koo Ju Yeong (Han Hye Jin) làm quản lý kế hoạch tại một trung tâm nghệ thuật, nơi trưng bày những màn trình diễn chất lượng cao. Cô dường như có một cuộc sống hoàn hảo cả về đời tư lẫn sự nghiệp. Nhưng thực tế, cô phải chịu đựng nỗi đau khi cố gắng sinh con với người chồng vô tính của mình. Lee Il Ri (Jin Seo Yun) độc thân và làm phó tổng biên tập cho một tạp chí thời trang. Cô bắt đầu sự nghiệp với tư cách là biên tập viên thời trang và đã nỗ lực hết mình để trở thành phó tổng biên tập. Cô vẫn ấp ủ một giấc mơ về hôn nhân, một giấc mơ mà cô vẫn chưa thực hiện được.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream10.com/share/d66e6fd222e1c0f49746452faa415c1c"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream10.com/share/1297bcaf6f829c2afe9cae03f1975683"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream10.com/share/5b347a27844fa303dd8c02b7da1c9206"
            },
        ]
    },

    {
        id: 109,
        title: "Lính Thủy Đánh Bộ Hoa Kỳ",
        subtitle: "MARINES",
        poster: "https://static.nutscdn.com/vimg/300-0/400f8be15e9029aef1b1c0e14256741a.jpg",
        imdb: "6.2",
        rate: "T16",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["tai-lieu", "chinh-luan", "tam-ly", "phieu-luu"],
        country: "my",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "linh-thuy-danh-bo-hoa-ky",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 10901, name: "US Marines", slug: "us-marines",
                image: "https://i.pravatar.cc/300?img=45", gender: "Nam"
            }
        ],
        description: "Bộ phim tài liệu quân sự hấp dẫn này theo chân Đơn vị Viễn chinh Thủy quân Lục chiến số 31 khi họ tiến hành các cuộc tập trận đầy nguy hiểm ở Thái Bình Dương.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/a6a506d4c5f267df973e248bb91942c0"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/e900ad3b2019268e3182123407fda545"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/b6666c8880a656847a6b36e85cccfd71"
            },
            {
                id: 4,
                title: "Tập 4",
                videoUrl: "https://vip.opstream90.com/share/ed2c74e394df9bcf67db4c5172c27f96"
            },
        ]
    },

    {
        id: 110,
        title: "Sông Trăng Hoán Mệnh",
        subtitle: "Moon River",
        poster: "https://static.nutscdn.com/vimg/300-0/65fda3ebd2ee308b4c2da5c13840fe5c.jpg",
        imdb: "7.7",
        rate: "T16",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["hoang-cung", "chinh-kich", "tinh-cam", "co-trang", "hai", "tam-ly", "ky-ao", "lang-man"],
        country: "han-quoc",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "song-trang-hoan-menh",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 11001, name: "Kim So-hyun", slug: "kim-so-hyun",
                image: "https://i.pravatar.cc/300?img=46", gender: "Nữ"
            }
        ],
        description: "Sông Trăng Hoán Mệnh (Moon River) là câu chuyện hoán thân đổi xác giữa một thế tử cao quý và một cô gái bán hàng rong. Từ khi thế tử phi qua đời, Thế tử Yi Gang mất đi nụ cười và chỉ một lòng muốn báo thù cho người thương. Thế nhưng, ngay khi kế hoạch trả thù đã tính toán từ lâu vừa có bước tiến đầu tiên thì Yi Gang gặp được Park Dal Yi, một cô gái bán hàng rong bị mất trí nhớ có dung mạo y hệt thế tử phi quá cố. Hai người bị hoán đổi linh hồn, buộc phải sống trong thân xác của nhau, mở ra chuỗi tình huống dở khóc dở cười khiến cuộc đời cả hai đảo lộn.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/9bc09ac880e071ceb1d63cdafdce6e84"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/7db8742948ee2a4a67999d26941bfa01"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/86cfe91693a00fcecb6b093bec3d293f"
            },
        ]
    },

    {
        id: 111,
        title: "Bốn Chuyện Vui",
        subtitle: "Those Days",
        poster: "https://static.nutscdn.com/vimg/300-0/1b881dc7aa3e3ae163e181f20cfe73ac.jpg",
        imdb: "7.7",
        rate: "T13",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "tinh-cam", "gia-dinh", "doi-thuong", "tam-ly"],
        country: "trung-quoc",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "bon-chuyen-vui",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 11101, name: "Diêm Ni", slug: "diem-ni",
                image: "https://i.pravatar.cc/300?img=47", gender: "Nữ"
            }
        ],
        description: "Minh Châu, một người phụ nữ có gia đình hạnh phúc và tình yêu ngọt ngào, vừa mới đăng ký kết hôn và biết mình có thai thì chồng cô, Kiến Kỳ, không may qua đời khi xả thân cứu người. Giữa muôn lời bàn tán, Minh Châu vẫn kiên định sẽ sinh đứa bé. Trong thời gian đó, cô đã tìm lại được bố mẹ ruột, nhờ có tình yêu thương vô bờ bến của bố mẹ, cô đã dần thoát khỏi đau thương. Nhưng bi kịch chưa dừng lại ở đó, bố chồng cô đột ngột qua đời, để lại khoản nợ khổng lồ khiến nhà chồng cô rơi vào cảnh kiệt quệ. Minh Châu không gục ngã, cô đứng ra gánh vác, làm rõ nợ nần, nhận thầu kinh doanh, đoàn kết các thành viên trong gia đình lại với nhau. Cuối cùng, gia đình nhà Minh Châu lại một lần nữa ngẩng cao đầu, dùng nghị lực phi thường bắt đầu gây dựng cuộc sống mới.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/b0b9da81cf357c8884a06de8ef72bea0"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/3006a068501fbf78748d4d51529610b8"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/b5eded274dbfe983c9a4bb1f5ed640cc"
            },
        ]
    },

    {
        id: 112,
        title: "Tội Ác Kẻ Làm Ngơ",
        subtitle: "As You Stood By",
        poster: "https://static.nutscdn.com/vimg/300-0/fbbab80c1c777f2286257cc120e4d108.jpg",
        imdb: "7.6",
        rate: "T18",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "gay-can", "hinh-su", "bi-an", "tam-ly", "chuyen-the"],
        country: "han-quoc",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "toi-ac-ke-lam-ngo",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 11201, name: "Jeon Do-yeon", slug: "jeon-do-yeon",
                image: "https://i.pravatar.cc/300?img=48", gender: "Nữ"
            }
        ],
        description: "Khi hai người phụ nữ âm mưu chấm dứt cuộc hôn nhân đầy bạo lực bằng cách giết người, một vị khách không ngờ tới xuất hiện và đe dọa phá vỡ mọi kế hoạch họ chuẩn bị.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/945e6b1aaf303dfdaf3c13fe0e08c02a"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/c1efb218329e5aba0896676f9f3b994f"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/4fe560444cca7edf1c75e4fa492ff7d2"
            },
        ]
    },

    {
        id: 113,
        title: "Sét Đánh giữa Trời Quang",
        subtitle: "Death by Lightning",
        poster: "https://static.nutscdn.com/vimg/300-0/0b60bcfcf4a871b5526308f0290ec089.jpg",
        imdb: "7.7",
        rate: "T16",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "hinh-su", "co-dien", "chinh-tri", "lich-su", "chuyen-the"],
        country: "my",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "set-danh-giua-troi-quang",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 11301, name: "Michael Shannon", slug: "michael-shannon",
                image: "https://i.pravatar.cc/300?img=49", gender: "Nam"
            }
        ],
        description: "Câu chuyện về James Garfield, từ kẻ vô danh vươn lên thành tổng thống thứ 20 của Hoa Kỳ – và Charles Guiteau, kẻ ám sát ông.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/408ea263486e7815e5e5cce5ee432353"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/3418782f19ba5d9a4e992474eb65d250"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream90.com/share/15322a5c9ba9bef26eb1388393e25a01"
            },
            {
                id: 4,
                title: "Tập 4",
                videoUrl: "https://vip.opstream90.com/share/4768620a673136ae86da54a779b72766"
            },
        ]
    },

    {
        id: 114,
        title: "Kẻ Lạc Loài",
        subtitle: "Pluribus",
        poster: "https://static.nutscdn.com/vimg/300-0/dce4f8aacc578425ca29b57696163340.webp",
        imdb: "8.5",
        rate: "T16",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "ky-ao", "vien-tuong"],
        country: "my",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "ke-lac-loai",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 11401, name: "Tom Hiddleston", slug: "tom-hiddleston",
                image: "https://i.pravatar.cc/300?img=50", gender: "Nam"
            }
        ],
        description: "Người bất hạnh nhất trên đời phải cứu thế giới khỏi ác mộng hạnh phúc.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream90.com/share/07fb6ce39032041f0d9e1cbeb08f2fb2"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream90.com/share/4e9d4f159d588700cf812f18d9920017"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream17.com/share/d209802512dcc915ce919fd10a63ce62"
            },
        ]
    },

    {
        id: 115,
        title: "Trò Chơi Thao Túng",
        subtitle: "The Manipulated",
        poster: "https://static.nutscdn.com/vimg/300-0/6b2c348d080c5cb9e147b75b15942117.jpg",
        imdb: "8.5",
        rate: "T16",
        year: "2025",
        // duration: "1h 54m",
        tags: [{ text: "T.Minh", color: "green" }],
        type: "phim-bo",
        genres: ["chinh-kich", "hanh-dong", "gay-can", "hinh-su", "tam-ly", "phieu-luu"],
        country: "han-quoc",
        topics: ["chinh-kich", "hanh-dong", "doi-thuong", "bi-an", "hai", "phieu-luu"],
        slug: "tro-choi-thao-tung",
        videoUrl: "https://www.youtube.com/embed/3KRc-KKYNFU",
        cast: [
            {
                id: 11501, name: "Lee Joon-gi", slug: "lee-joon-gi",
                image: "https://i.pravatar.cc/300?img=51", gender: "Nam"
            }
        ],
        description: "Tae Joong là một người đàn ông bình thường, đang sống cuộc đời yên ổn nhưng tất cả bỗng đảo lộn khi anh bị kết án tù oan với tội danh nghiêm trọng. Ở trong tù, anh phát hiện ra mọi thứ đều đã bị sắp đặt bởi Yo Han - kẻ giật dây phía sau. Vì vậy khi được trả tự do, Tae Joong bắt đầu con đường báo thù, trả lại công lý cho bản thân và đối mặt với kẻ đã thao túng cuộc đời anh.\n",
        episodes: [
            {
                id: 1,
                title: "Tập 1",
                videoUrl: "https://vip.opstream10.com/share/5db16d02db25b9673ff2f72440366df0"
            },
            {
                id: 2,
                title: "Tập 2",
                videoUrl: "https://vip.opstream10.com/share/c358fd9b46b9fddccddd7a427e522f9b"
            },
            {
                id: 3,
                title: "Tập 3",
                videoUrl: "https://vip.opstream10.com/share/e988d81b705df34d7735e84bdd0220f9"
            },
            {
                id: 4,
                title: "Tập 4",
                videoUrl: "https://vip.opstream10.com/share/29ee95b93fb0808302bdd375a72e2de5"
            },
        ]
    },
];

// THÊM DỮ LIỆU LỊCH SỬ XEM (Lấy ví dụ 8 phim cuối)
export const MOCK_WATCH_HISTORY: Movie[] = MOCK_ALL_MOVIES.slice(0, 10).map(movie => ({
    ...movie,
}));

export const MOCK_FAVORITES_LIST: Movie[] = MOCK_ALL_MOVIES.slice(5, 15).map(movie => ({
    ...movie,
}));

// Thêm vào đầu file Home.tsx hoặc bên trong component
export const getGenreTitle = (slug: string) => {
    const genreMap: { [key: string]: string } = {
        "phim-le": "Phim Lẻ",
        "phim-bo": "Phim Bộ",

        "kinh-di": "Kinh Dị",
        "co-dien": "Cổ Điển",
        "khoa-hoc": "Khoa Học",
        "ky-ao": "Kỳ Ảo",
        "vien-tuong": "Viễn Tưởng",
        "chuyen-the": "Chuyển Thể",
        "hanh-dong": "Hành Động",
        "hai": "Hài",
        "chinh-kich": "Chính Kịch",
        "hinh-su": "Hình Sự",
        "bi-an": "Bí Ẩn",
        "tam-ly": "Tâm Lý",
        "tinh-cam": "Tình Cảm",
        "lang-man": "Lãng Mạn",
        "anime": "Anime",
        "gia-tuong": "Giả Tưởng",
        "chieu-rap": "Chiếu Rạp",
        "gay-can": "Gay Cấn",
        "hoat-hinh": "Hoạt Hình",
    };
    // Nếu tìm thấy thì trả về tên đẹp, không thì trả về slug gốc
    return genreMap[slug] || slug;
};

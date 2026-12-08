import { Movie, Actor } from "../data/mockData";

export const getRecommendedMovies = (
    allMovies: Movie[],
    history: Movie[],
    favMovies: Movie[],
    favActors: Actor[],
    limit: number = 10
): Movie[] => {
    // 1. Phân tích User Profile (Sở thích)
    const userGenres = new Set<string>();
    const userTopics = new Set<string>();
    const userFavActorNames = new Set<string>(); // Set tên diễn viên yêu thích
    const watchedIds = new Set<string | number>();

    // Lấy sở thích từ Lịch sử & Phim Yêu thích
    [...history, ...favMovies].forEach(movie => {
        movie.genres.forEach(g => userGenres.add(g));
        movie.topics?.forEach(t => userTopics.add(t));
        watchedIds.add(movie.id);
    });

    // Lấy tên diễn viên từ Danh sách Diễn viên Yêu thích
    favActors.forEach(actor => {
        userFavActorNames.add(actor.name);
    });

    // 2. Chấm điểm (Scoring System)
    const scoredMovies = allMovies.map(movie => {
        // Loại bỏ phim đã xem
        if (watchedIds.has(movie.id)) return { movie, score: -9999 };

        let score = 0;

        // Nếu phim có diễn viên nằm trong list yêu thích
        const hasFavActor = movie.cast?.some(movieActor =>
            userFavActorNames.has(movieActor.name)
        );
        if (hasFavActor) score += 10;

        // Tiêu chí 2: Trùng Thể loại
        movie.genres.forEach(g => {
            if (userGenres.has(g)) score += 2;
        });

        // Tiêu chí 3: Trùng Chủ đề
        movie.topics?.forEach(t => {
            if (userTopics.has(t)) score += 3;
        });

        // Tiêu chí 4: Điểm IMDb
        score += Number(movie.imdb || 0);

        // Tiêu chí 5: Phim mới
        const currentYear = new Date().getFullYear().toString();
        if (movie.year === currentYear) score += 1;

        return { movie, score };
    });

    // 3. Lọc và Sắp xếp
    const recommendations = scoredMovies
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(item => item.movie);

    return recommendations.slice(0, limit);
};

// Hàm getRelatedMovies
export const getRelatedMovies = (currentMovie: Movie, allMovies: Movie[], limit: number = 6): Movie[] => {
    return allMovies
        .filter(movie =>
            movie.id !== currentMovie.id &&
            movie.genres.some(g => currentMovie.genres.includes(g))
        )
        .sort((a, b) => Number(b.imdb || 0) - Number(a.imdb || 0))
        .slice(0, limit);
}

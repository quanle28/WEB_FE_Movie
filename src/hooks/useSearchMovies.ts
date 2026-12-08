import { useState, useEffect } from "react";
import { Movie } from "../data/mockData";

type SearchResponse = {
    movieSearch: Movie[];
    castSearch: any[];
};

export const useSearchMovies = (query: string) => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [casts, setCasts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Nếu query rỗng thì reset và không gọi API
        if (!query || query.trim() === "") {
            setMovies([]);
            setCasts([]);
            return;
        }

        const fetchSearch = async () => {
            setIsLoading(true);
            try {
                const response = await fetch('http://localhost:8080/movie/search', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ textSearch: query })
                });

                if (response.ok) {
                    const data: SearchResponse = await response.json();
                    setMovies(data.movieSearch || []);
                    setCasts(data.castSearch || []); // Lưu diễn viên
                }
            } catch (error) {
                console.error("Lỗi tìm kiếm:", error);
            } finally {
                setIsLoading(false);
            }
        };

        // Debounce: Chờ 500ms sau khi ngừng gõ mới gọi API
        const timeoutId = setTimeout(fetchSearch, 500);

        return () => clearTimeout(timeoutId);
    }, [query]);

    return { movies, casts, isLoading };
};

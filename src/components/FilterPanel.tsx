import React from 'react';
import {FILTER_DATA, FilterState} from "../data/mockData.ts";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    filters: FilterState;
    setFilters: (newFilters: FilterState) => void;
    onApply: () => void;
};

export const FilterPanel: React.FC<Props> = ({ isOpen, onClose, filters, setFilters, onApply }) => {
    if (!isOpen) return null;

    // Hàm helper để render một dòng lọc
    const renderFilterRow = (label: string, key: keyof FilterState, options: { label: string, value: string }[]) => (
        <div className="filter-row">
            <span className="filter-label">{label}:</span>
            <div className="filter-options">
                {options.map((opt) => (
                    <button
                        key={opt.value}
                        className={`filter-btn ${filters[key] === opt.value ? 'active' : ''}`}
                        onClick={() => setFilters({ ...filters, [key]: opt.value })}
                    >
                        {opt.label}
                    </button>
                ))}
            </div>
        </div>
    );

    return (
        <div className="filter-panel">
            {renderFilterRow("Quốc gia", "country", FILTER_DATA.countries)}
            {renderFilterRow("Loại phim", "type", FILTER_DATA.types)}
            {renderFilterRow("Xếp hạng", "rating", FILTER_DATA.ratings)}
            {renderFilterRow("Thể loại", "genre", FILTER_DATA.genres)}
            {renderFilterRow("Phiên bản", "quality", FILTER_DATA.qualities)}
            {renderFilterRow("Năm sản xuất", "year", FILTER_DATA.years)}

            <div className="filter-row">
                <span className="filter-label">Sắp xếp:</span>
                <div className="filter-options">
                    {FILTER_DATA.sorts.map((opt) => (
                        <button
                            key={opt.value}
                            className={`filter-btn ${filters.sort === opt.value ? 'active' : ''}`}
                            onClick={() => setFilters({ ...filters, sort: opt.value })}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-actions">
                <button className="btn-apply" onClick={onApply}>
                    Lọc kết quả <i className="fa-solid fa-arrow-right"></i>
                </button>
                <button className="btn-close-filter" onClick={onClose}>
                    Đóng
                </button>
            </div>
        </div>
    );
};

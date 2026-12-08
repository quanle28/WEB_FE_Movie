import React from 'react';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { MOCK_STATS } from '../data/mockData';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Legend
} from 'recharts';

export const StatsPage: React.FC = () => {
    return (
        <div className="admin-layout">
            <AdminSidebar />

            <main className="admin-content">
                <header className="admin-header">
                    <h1>Tổng quan hệ thống</h1>
                    <div className="date-filter">
                        <span>Hôm nay: {new Date().toLocaleDateString('vi-VN')}</span>
                    </div>
                </header>

                {/* --- 1. SUMMARY CARDS --- */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon movie">
                            <i className="fa-solid fa-film"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Tổng Phim</h3>
                            <p>{MOCK_STATS.totalMovies}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon user">
                            <i className="fa-solid fa-users"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Thành viên</h3>
                            <p>{MOCK_STATS.totalUsers}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon view">
                            <i className="fa-solid fa-eye"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Lượt xem</h3>
                            <p>{MOCK_STATS.totalViews}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon money">
                            <i className="fa-solid fa-coins"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Doanh thu</h3>
                            <p>{MOCK_STATS.revenue}</p>
                        </div>
                    </div>
                </div>

                {/* --- 2. CHARTS SECTION --- */}
                <div className="charts-container">
                    {/* Biểu đồ tăng trưởng (Area Chart) */}
                    <div className="chart-box main-chart">
                        <div className="chart-header">
                            <h3>Tăng trưởng truy cập & Người dùng</h3>
                        </div>
                        <div style={{ width: '100%', height: 300 }}>
                            <ResponsiveContainer>
                                <AreaChart data={MOCK_STATS.monthlyGrowth}>
                                    <defs>
                                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                        </linearGradient>
                                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#9ca3af" />
                                    <YAxis stroke="#9ca3af" />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                    <Tooltip contentStyle={{backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff'}} />
                                    <Legend />
                                    <Area type="monotone" dataKey="views" stroke="#3b82f6" fillOpacity={1} fill="url(#colorViews)" name="Lượt xem" />
                                    <Area type="monotone" dataKey="users" stroke="#10b981" fillOpacity={1} fill="url(#colorUsers)" name="User mới" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Top Trending (Bar Chart Ngang) */}
                    <div className="chart-box side-chart">
                        <div className="chart-header">
                            <h3>Top Phim Thịnh Hành</h3>
                        </div>
                        <div className="top-movies-list">
                            {MOCK_STATS.topMovies.map((movie, idx) => (
                                <div key={idx} className="top-movie-item">
                                    <div className="rank">#{idx + 1}</div>
                                    <div className="info">
                                        <span className="title">{movie.title}</span>
                                        <span className="views">{movie.views.toLocaleString()} views</span>
                                    </div>
                                    <div className="bar-bg">
                                        <div className="bar-fill" style={{width: `${(movie.views / 12000) * 100}%`}}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

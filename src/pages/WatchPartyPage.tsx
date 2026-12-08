import React, { useEffect, useState, useRef } from 'react';
import {useLocation, useNavigate, useParams} from 'react-router-dom';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';
import Player from '../components/Player';
import Artplayer from 'artplayer';
import {getGenreTitle} from "../data/mockData.ts";
import {ShareModal} from "../components/ShareModal.tsx";

const THEME = {
    bgMain: '#0a0a0a',
    bgSecondary: '#141414',
    bgInput: '#1f1f1f',
    borderColor: '#2a2a2a',
    textPrimary: '#ffffff',
    textSecondary: '#a0a0a0',
    accent: '#23ade5',
    danger: '#e74c3c', // Màu đỏ cho nút kết thúc
};

interface Message {
    type: 'CHAT' | 'PLAY' | 'PAUSE' | 'SEEK' | 'JOIN' | 'SYNC' | 'REQUEST_SYNC' | 'END_PARTY';
    sender: string;
    content?: string;
    timestamp?: number;
    isPlaying?: boolean;
    movieInfo?: {
        title: string;
        subTitle: string;
        desc: string;
        poster: string;
        genre: string[];
    };
}

export const WatchPartyPage: React.FC = () => {
    const { roomId } = useParams<{ roomId: string }>();
    const videoUrl = 'https://vip.opstream90.com/20251122/18286_e52c9599/index.m3u8';
    const location = useLocation();
    const initialMovieState = location.state || {};
    const socketRef = useRef<any>(null);
    const navigate = useNavigate();
    // State mới cho Modal chia sẻ
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);

    const [movieInfo, setMovieInfo] = useState({
        title: initialMovieState.title || 'Phim đang chiếu',
        subTitle: initialMovieState.subTitle || 'Movie Title',
        description: initialMovieState.description || 'Chưa có mô tả cho phim này.',
        posterUrl: initialMovieState.posterUrl || 'https://image.tmdb.org/t/p/w200/q719jXXEzOoYaps6babgKnONONX.jpg',
        genre: initialMovieState.genre || [],
    });

    // const username = localStorage.getItem('username') || 'Khách ' + Math.floor(Math.random() * 1000);
    // const isHost = !username.startsWith('Khách');
    const initialUsername = localStorage.getItem('username') || 'Khách';
    const [username] = useState(() => {
        if (!location.state) return `${initialUsername}_${Math.floor(Math.random() * 999)}`;
        return initialUsername;
    });

    const isHost = !!location.state;

    // State lưu trạng thái phòng đã kết thúc hay chưa (cho Guest)
    const [isPartyEnded, setIsPartyEnded] = useState(false);

    const [messages, setMessages] = useState<Message[]>([]);
    const [chatInput, setChatInput] = useState('');
    const clientRef = useRef<any>(null);
    const artRef = useRef<Artplayer | null>(null);
    const isRemoteUpdate = useRef(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // 1. KẾT NỐI SOCKET
    useEffect(() => {
        const socket = new SockJS('http://localhost:8080/ws');
        const client = Stomp.over(socket);
        client.debug = () => {};

        socketRef.current = client;

        client.connect({}, () => {
            if (socketRef.current !== client) return;

            clientRef.current = client;
            client.subscribe(`/topic/party/${roomId}`, (payload: any) => {
                if (socketRef.current !== client) return;

                const msg: Message = JSON.parse(payload.body);
                handleIncomingMessage(msg, client);
            });
            client.send(`/app/party/${roomId}`, {}, JSON.stringify({
                type: 'JOIN', sender: username, content: 'đã tham gia phòng!', timestamp: Date.now()
            }));
            if (!isHost) {
                setTimeout(() => {
                    client.send(`/app/party/${roomId}`, {}, JSON.stringify({
                        type: 'REQUEST_SYNC',
                        sender: username
                    }));
                }, 500); // Delay nhỏ 0.5s để đảm bảo Host nhận được tin
            }
        });
        return () => { if (client && client.connected) client.disconnect(); };
    }, [roomId]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    // 2. XỬ LÝ TIN NHẮN
    const handleIncomingMessage = (msg: Message, activeClient: any) => {
        if (!msg.timestamp) msg.timestamp = Date.now();

        // --- XỬ LÝ KHI HOST KẾT THÚC PHÒNG ---
        if (msg.type === 'END_PARTY') {
            // Dừng video ngay lập tức
            if (artRef.current) {
                artRef.current.pause();
                artRef.current.fullscreen = false; // Thoát toàn màn hình nếu đang xem
            }
            // Hiển thị màn hình kết thúc
            setIsPartyEnded(true);
            return; // Dừng xử lý các logic khác
        }

        if (msg.type === 'CHAT' || msg.type === 'JOIN' || msg.type === 'SYNC') {
            setMessages(prev => [...prev, msg]);
        }

        if (msg.type === 'REQUEST_SYNC' && msg.sender !== username) {
            if (artRef.current && isHost) {
                activeClient.send(`/app/party/${roomId}`, {}, JSON.stringify({
                    type: 'SYNC',
                    sender: username,
                    content: 'đã đồng bộ luồng phát video!',
                    timestamp: artRef.current.currentTime,
                    isPlaying: artRef.current.playing,
                    movieInfo: {
                        title: movieInfo.title,
                        subTitle: movieInfo.subTitle,
                        desc: movieInfo.description,
                        poster: movieInfo.posterUrl,
                        genre: movieInfo.genre
                    }
                }));
            }
        }

        if (msg.type === 'SYNC' && msg.sender !== username && artRef.current) {
            if (msg.movieInfo) {
                setMovieInfo(prev => ({
                    ...prev,
                    title: msg.movieInfo!.title,
                    subTitle: msg.movieInfo!.subTitle,
                    description: msg.movieInfo!.desc,
                    posterUrl: msg.movieInfo!.poster,
                    genre: msg.movieInfo!.genre || []
                }));
            }

            const player = artRef.current;
            const timeDiff = Math.abs(player.currentTime - (msg.timestamp || 0));
            if (timeDiff > 0.5) player.currentTime = msg.timestamp || 0;

            if (msg.isPlaying) {
                if (!player.playing) player.play().catch(() => { player.muted = true; player.play(); });
            } else {
                if (player.playing) player.pause();
            }
            player.notice.show = `Đã đồng bộ theo ${msg.sender}`;
        }

        if (msg.sender !== username && artRef.current &&
            !['SYNC', 'REQUEST_SYNC', 'JOIN', 'CHAT'].includes(msg.type)) {
            isRemoteUpdate.current = true;
            const player = artRef.current;
            if (msg.type === 'PLAY') { player.play(); player.notice.show = `${msg.sender} play`; }
            else if (msg.type === 'PAUSE') { player.pause(); player.notice.show = `${msg.sender} pause`; }
            else if (msg.type === 'SEEK' && msg.timestamp !== undefined) { player.currentTime = msg.timestamp; player.notice.show = `${msg.sender} seek`; }
            setTimeout(() => isRemoteUpdate.current = false, 500);
        }
    };

    // 3. HÀM XỬ LÝ CHỦ PHÒNG BẤM KẾT THÚC
    const handleEndParty = () => {
        if (!isHost) return;

        // Gửi tin nhắn kết thúc cho tất cả mọi người
        if (clientRef.current) {
            clientRef.current.send(`/app/party/${roomId}`, {}, JSON.stringify({
                type: 'END_PARTY',
                sender: username
            }));
        }

        // Host thoát ngay lập tức
        alert("Xem chung đã kết thúc!");
        navigate('/'); // Quay về trang chủ (hoặc đường dẫn bạn muốn)
    };

    const sendChat = (e: React.FormEvent) => {
        e.preventDefault();
        if (!chatInput.trim() || !clientRef.current) return;
        clientRef.current.send(`/app/party/${roomId}`, {}, JSON.stringify({
            type: 'CHAT', sender: username, content: chatInput, timestamp: Date.now()
        }));
        setChatInput('');
    };

    const formatTime = (timestamp?: number) => {
        if (!timestamp) return '';
        return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // --- SỬA LỖI GIAO DIỆN TẠI ĐÂY ---
    return (
        <div className="watch-party-layout" style={{
            display: 'flex',
            height: '100vh',         // Full chiều cao màn hình
            paddingTop: '64px',      // ✅ FIX 1: Dùng padding thay vì margin để tránh bị ẩn dưới header fixed
            boxSizing: 'border-box', // Tính cả padding vào height
            background: THEME.bgMain,
            overflow: 'hidden'       // Không cho scroll trán trang
        }}>
            <ShareModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                url={window.location.href} // Lấy URL hiện tại của trình duyệt
            />

            {/* CỘT TRÁI: VIDEO + INFO */}
            <div className="main-content" style={{
                flex: 3,
                display: 'flex',
                flexDirection: 'column',
                overflowY: 'auto', // Scroll nội dung bên trong cột này
                // borderRight: `1px solid ${THEME.borderColor}`
            }}>
                {/* VIDEO WRAPPER */}
                {/* ✅ FIX 2: Loại bỏ padding-top 56.25% (gây lỗi khoảng đen) */}
                {/* Dùng aspect-ratio và max-height để video không bao giờ vượt quá màn hình */}
                <div className="player-container" style={{
                    width: '100%',
                    backgroundColor: '#000',
                    display: 'flex',
                    justifyContent: 'center', // Căn giữa video nếu màn hình quá rộng
                    borderBottom: `1px solid ${THEME.borderColor}`
                }}>
                    <div style={{
                        width: '100%',
                        maxWidth: '100%',
                        aspectRatio: '16/9',        // Giữ tỷ lệ 16:9 chuẩn
                        maxHeight: 'calc(100vh - 160px)', // Giới hạn chiều cao: Full màn hình trừ đi header và chừa 1 chút
                        position: 'relative',
                        marginTop: '29.5px',
                    }}>
                        {/* --- LỚP PHỦ THÔNG BÁO KHI KẾT THÚC (CHO GUEST) --- */}
                        {isPartyEnded && (
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, width: '100%', height: '100%',
                                background: 'rgba(0, 0, 0, 0.85)',
                                zIndex: 999,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#fff'
                            }}>
                                <h2 style={{ marginBottom: '20px', fontSize: '24px', color: THEME.accent }}>🎬 Rạp chiếu đã kết thúc</h2>
                                <p style={{ marginBottom: '30px', color: '#ccc' }}>Cảm ơn bạn đã tham gia. Vui lòng quay lại trang chủ!</p>
                                <button
                                    onClick={() => navigate('/')}
                                    style={{
                                        padding: '12px 24px',
                                        background: THEME.accent,
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '30px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        fontSize: '16px'
                                    }}
                                >
                                    Quay về trang chủ
                                </button>
                            </div>
                        )}

                        <Player
                            option={{
                                url: videoUrl,
                                type: 'm3u8',
                                autoplay: false,
                                theme: THEME.accent,
                                fullscreen: true,
                                setting: true,
                                volume: 0.7,
                                isLive: false,
                                autoSize: false, // Tắt autoSize để Artplayer theo size container cha
                            }}
                            getInstance={(art) => { artRef.current = art; }}
                            onManualSync={() => {
                                if (clientRef.current && artRef.current) {
                                    artRef.current.notice.show = 'Đang yêu cầu đồng bộ...';
                                    clientRef.current.send(`/app/party/${roomId}`, {}, JSON.stringify({ type: 'REQUEST_SYNC', sender: username }));
                                }
                            }}
                            onPlay={() => !isRemoteUpdate.current && clientRef.current?.send(`/app/party/${roomId}`, {}, JSON.stringify({ type: 'PLAY', sender: username, timestamp: artRef.current?.currentTime }))}
                            onPause={() => !isRemoteUpdate.current && clientRef.current?.send(`/app/party/${roomId}`, {}, JSON.stringify({ type: 'PAUSE', sender: username, timestamp: artRef.current?.currentTime }))}
                            onSeek={(time) => !isRemoteUpdate.current && clientRef.current?.send(`/app/party/${roomId}`, {}, JSON.stringify({ type: 'SEEK', sender: username, timestamp: time }))}
                        />
                    </div>
                </div>

                {/* THÔNG TIN PHIM */}
                <div style={{ padding: '20px', color: '#fff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        {/* BÊN TRÁI: User Info */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ff4757', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                {username.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div style={{ fontWeight: 'bold', fontSize: '15px' }}>{username} {isHost && <span style={{color: '#f1c40f', fontSize: '12px'}}>👑</span>}</div>
                                <div style={{ fontSize: '12px', color: '#888' }}>{isHost ? 'Chủ phòng' : 'Khách'}</div>
                            </div>
                        </div>

                        {/* RIGHT ACTIONS */}
                        <div style={{ display: 'flex', gap: '10px' }}>

                            {/* NÚT CHIA SẺ (Luôn hiện với mọi người) */}
                            <button
                                onClick={() => setIsShareModalOpen(true)}
                                style={{
                                    background: 'transparent',
                                    border: `1px solid ${THEME.borderColor}`,
                                    color: '#ccc',
                                    padding: '8px 16px',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', gap: '6px',
                                    fontSize: '13px',
                                    transition: 'all 0.2s'
                                }}
                                onMouseOver={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.color = '#fff' }}
                                onMouseOut={e => { e.currentTarget.style.borderColor = THEME.borderColor; e.currentTarget.style.color = '#ccc' }}
                            >
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                                Chia sẻ
                            </button>

                            {/* NÚT KẾT THÚC (Chỉ Host) */}
                            {isHost && (
                                <button
                                    onClick={() => { if(window.confirm("Kết thúc buổi xem chung?")) handleEndParty(); }}
                                    style={{
                                        background: THEME.danger,
                                        color: '#fff',
                                        border: 'none',
                                        padding: '8px 16px',
                                        borderRadius: '4px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: '6px',
                                        fontSize: '13px'
                                    }}
                                >
                                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
                                    Kết thúc
                                </button>
                            )}
                        </div>
                    </div>

                    {/*<div style={{ height: '1px', background: '#333', marginBottom: '20px' }}></div>*/}

                    {/*<div style={{ display: 'flex', gap: '20px' }}>*/}
                    {/*    <div style={{ width: '100px', height: '150px', background: '#333', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>*/}
                    {/*        <img src={movieInfo.posterUrl} alt="Poster" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />*/}
                    {/*    </div>*/}
                    {/*    <div style={{ flex: 1 }}>*/}
                    {/*        <h1 style={{ fontSize: '22px', fontWeight: 'bold', margin: '0 0 5px 0' }}>{movieInfo.title}</h1>*/}
                    {/*        <div style={{ fontSize: '13px', color: '#888', marginBottom: '10px' }}>{movieInfo.subTitle}</div>*/}
                    {/*        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>*/}
                    {/*            {movieInfo.genre.map(tag => (*/}
                    {/*                <span key={tag} style={{ background: '#222', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', color: '#ccc' }}>{getGenreTitle(tag)}</span>*/}
                    {/*            ))}*/}
                    {/*        </div>*/}
                    {/*        <p style={{fontSize: '13px', color: '#bbb', marginTop: '10px', lineHeight: '1.5'}}>*/}
                    {/*            {movieInfo.description}*/}
                    {/*        </p>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>
            </div>

            {/* CỘT PHẢI: CHAT */}
            <div className="party-chat-container" style={{ flex: 1, maxWidth: '350px', minWidth: '300px', borderRadius: "12px", background: THEME.bgSecondary, display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '15px', borderBottom: `1px solid ${THEME.borderColor}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 'bold', color: '#fff' }}>Trò chuyện</span>
                    {/*<span style={{ fontSize: '12px', color: '#888', cursor: 'pointer' }}>Ẩn chat</span>*/}
                </div>

                <div ref={chatContainerRef} style={{ flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {messages.map((msg, idx) => {
                        if (msg.type === 'JOIN' || msg.type === 'SYNC') {
                            return <div key={idx} style={{ textAlign: 'center', fontSize: '11px', color: '#666' }}>{msg.sender} {msg.content}</div>;
                        }
                        return (
                            <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#444', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#fff' }}>
                                    {msg.sender.charAt(0)}
                                </div>
                                <div>
                                    <div style={{ fontSize: '12px', color: '#aaa', marginBottom: '2px' }}>{msg.sender} <span style={{fontSize: '10px', opacity: 0.6}}>{formatTime(msg.timestamp)}</span></div>
                                    <div style={{ color: '#eee', fontSize: '13px', lineHeight: '1.4', background: '#222', padding: '6px 10px', borderRadius: '0 8px 8px 8px' }}>{msg.content}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div style={{ padding: '15px', borderTop: `1px solid ${THEME.borderColor}` }}>
                    <form onSubmit={sendChat} style={{ display: 'flex', gap: '8px' }}>
                        <input
                            value={chatInput}
                            onChange={e => setChatInput(e.target.value)}
                            style={{ flex: 1, padding: '10px', borderRadius: '20px', border: 'none', background: '#333', color: '#fff', outline: 'none', fontSize: '13px' }}
                            placeholder="Nhập tin nhắn..."
                        />
                    </form>
                </div>
            </div>
        </div>
    );
};

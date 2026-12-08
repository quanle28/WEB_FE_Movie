import React, { useEffect, useRef } from 'react';
import Artplayer from 'artplayer';
import Hls from 'hls.js';

interface PlayerProps {
    option: any;
    getInstance: (art: Artplayer) => void;
    onPlay?: () => void;
    onPause?: () => void;
    onSeek?: (time: number) => void;
    // 👇 Thêm prop mới nhận hàm đồng bộ
    onManualSync?: () => void;
}

export default function Player({ option, getInstance, onPlay, onPause, onSeek, onManualSync }: PlayerProps) {
    const artRef = useRef<HTMLDivElement>(null);

    // Lưu các hàm vào Ref để tránh lỗi Stale Closure
    const onPlayRef = useRef(onPlay);
    const onPauseRef = useRef(onPause);
    const onSeekRef = useRef(onSeek);
    const onManualSyncRef = useRef(onManualSync);

    useEffect(() => {
        onPlayRef.current = onPlay;
        onPauseRef.current = onPause;
        onSeekRef.current = onSeek;
        onManualSyncRef.current = onManualSync;
    }, [onPlay, onPause, onSeek, onManualSync]);

    useEffect(() => {
        const art = new Artplayer({
            ...option,
            container: artRef.current,

            // 👇 THÊM NÚT ĐỒNG BỘ VÀO THANH ĐIỀU KHIỂN
            controls: [
                {
                    name: 'sync-button',
                    index: 20, // Vị trí (càng lớn càng nằm bên phải)
                    position: 'right', // Nằm bên phải
                    // HTML cho nút bấm (Icon + Chữ)
                    html: `
                        <div style="display: flex; align-items: center; gap: 5px; cursor: pointer; padding: 0 10px;">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3"/>
                            </svg>
                            <span style="font-size: 13px; font-weight: bold;">Đồng bộ</span>
                        </div>
                    `,
                    tooltip: 'Đồng bộ video với chủ phòng',
                    click: function () {
                        // Gọi hàm Sync khi bấm
                        if (onManualSyncRef.current) {
                            onManualSyncRef.current();
                        }
                    },
                },
            ],

            customType: {
                m3u8: function (video: HTMLVideoElement, url: string, art: Artplayer) {
                    if (Hls.isSupported()) {
                        const hls = new Hls();
                        hls.loadSource(url);
                        hls.attachMedia(video);
                        art.hls = hls;
                        art.on('destroy', () => hls.destroy());
                    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
                        video.src = url;
                    } else {
                        art.notice.show = 'Trình duyệt không hỗ trợ HLS';
                    }
                },
            },
        });

        // Event listeners
        art.on('play', () => onPlayRef.current?.());
        art.on('pause', () => onPauseRef.current?.());
        art.on('seek', (currentTime) => onSeekRef.current?.(currentTime));

        if (getInstance && typeof getInstance === 'function') {
            getInstance(art);
        }

        return () => {
            if (art && art.destroy) {
                art.destroy(false);
            }
        };
    }, []);

    return <div ref={artRef} style={{ width: '100%', height: '100%' }}></div>;
}

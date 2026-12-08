// Component Modal Chia Sẻ
export const ShareModal = ({ isOpen, onClose, url }: { isOpen: boolean; onClose: () => void; url: string }) => {
    if (!isOpen) return null;

    const handleCopy = () => {
        navigator.clipboard.writeText(url);
        // alert('Đã sao chép liên kết vào bộ nhớ tạm!');
        onClose();
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(0, 0, 0, 0.5)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={onClose}>
            <div style={{
                background: '#fff', padding: '20px', borderRadius: '12px', width: '400px',
                color: '#333', position: 'relative'
            }} onClick={e => e.stopPropagation()}>

                <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>Liên kết gửi bạn bè</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input
                        readOnly
                        value={url}
                        style={{
                            padding: '10px', borderRadius: '6px', border: '1px solid #ddd',
                            background: '#f9f9f9', color: '#555', fontSize: '13px'
                        }}
                    />
                    <button
                        onClick={handleCopy}
                        style={{
                            padding: '10px', background: '#333', color: '#fff', border: 'none',
                            borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer'
                        }}
                    >
                        Sao chép
                    </button>
                </div>
            </div>
        </div>
    );
};

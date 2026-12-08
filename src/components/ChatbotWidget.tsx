import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
// Bạn có thể tìm icon "robot" hoặc "clapperboard" từ thư viện lucide-react hoặc font-awesome
import { MessageSquare, Send, X, Loader2 } from 'lucide-react';

interface Message {
    id: number;
    from: 'user' | 'bot';
    text: string;
    timestamp: Date;
}

const ChatbotWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 0,
            from: 'bot',
            text: 'Xin chào! Mình là CineBot 🎬. Bạn muốn tìm phim gì hôm nay? (VD: "Phim hành động mới nhất", "Phim của Thành Long")',
            timestamp: new Date(),
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now(),
            from: 'user',
            text: input.trim(),
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // Gọi API mới của bạn
            const response = await axios.post('http://localhost:8080/movie/send', {
                message: userMessage.text
            });

            const botMessage: Message = {
                id: Date.now() + 1,
                from: 'bot',
                text: typeof response.data === 'string' ? response.data : 'Có lỗi định dạng phản hồi.',
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Lỗi chatbot:", error);
            const errorMessage: Message = {
                id: Date.now() + 1,
                from: 'bot',
                text: 'Oups! Hệ thống đang quá tải. Bạn thử lại sau vài phút nhé 😅.',
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={`chatbot-wrapper ${isOpen ? 'open' : ''}`}>
            {/* Nút mở Chatbot */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="chatbot-toggle-btn glow-effect"
                    aria-label="Mở chatbot"
                >
                    <MessageSquare size={24} color="white" />
                </button>
            )}

            {/* Cửa sổ Chat */}
            <div className="chatbox-container">
                {/* Header */}
                <div className="chatbox-header">
                    <div className="header-info">
                        <div className="bot-avatar">
                            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" alt="CineBot Avatar" />
                            <span className="online-status"></span>
                        </div>
                        <div className="bot-details">
                            <span className="bot-name">CineBot Trợ Lý 🎬</span>
                            <span className="bot-status">Luôn sẵn sàng hỗ trợ</span>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="close-btn">
                        <X size={20} />
                    </button>
                </div>

                {/* Danh sách tin nhắn */}
                <div className="chatbox-messages">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`message-row ${msg.from === 'user' ? 'user-row' : 'bot-row'}`}
                        >
                            {msg.from === 'bot' && (
                                <div className="message-avatar">
                                    <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" alt="Bot" />
                                </div>
                            )}
                            <div className="message-content">
                                <div className="message-bubble">
                                    {/* Hỗ trợ hiển thị xuống dòng nếu AI trả về \n */}
                                    {msg.text.split('\n').map((line, i) => (
                                        <p key={i}>{line}</p>
                                    ))}
                                </div>
                                <span className="message-time">{formatTime(msg.timestamp)}</span>
                            </div>
                        </div>
                    ))}

                    {/* Hiệu ứng đang gõ */}
                    {isLoading && (
                        <div className="message-row bot-row typing">
                            <div className="message-avatar">
                                <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" alt="Bot" />
                            </div>
                            <div className="message-bubble typing-bubble">
                                <div className="typing-dots">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Khu vực nhập liệu */}
                <div className="chatbox-input-area">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                        className="chat-input"
                        placeholder="Nhập câu hỏi về phim..."
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSend}
                        className="send-btn"
                        disabled={!input.trim() || isLoading}
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatbotWidget;

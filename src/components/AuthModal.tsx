import React, {useEffect, useState} from "react";
import LogoMovie from "../assets/LOGOOO.svg";
import {toast} from "react-toastify";

type Props = {
    open: boolean;
    mode: "login" | "register";
    onClose: () => void;
    onSwitchMode: (m: "login" | "register") => void;

    onLoginSuccess: (userData: any) => void;
};

export const AuthModal: React.FC<Props> = ({
                                               open,
                                               mode,
                                               onClose,
                                               onSwitchMode,
                                               onLoginSuccess,
                                           }) => {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const prevent = (e: React.MouseEvent) => e.stopPropagation();

    const isLogin = mode === "login";
    const title = isLogin ? "Đăng nhập" : "Tạo tài khoản mới";
    const submitText = isLogin ? "Đăng nhập" : "Đăng ký";

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        confirmPassword: "", // Thêm vào đây để kiểm tra
        email: "",
        fullName: "",
        phone: "",
        dateOfBirth: "",
        gender: "male"
    });

    useEffect(() => {
        setError("");
        // Reset form khi đóng/mở hoặc đổi chế độ
        setFormData({
            username: "",
            password: "",
            confirmPassword: "",
            email: "",
            fullName: "",
            phone: "",
            dateOfBirth: "",
            gender: "male"
        });
    }, [open, mode]);

    // Xử lý nhập liệu
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // XỬ LÝ SUBMIT (GỌI API)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        const url = isLogin
            ? 'http://localhost:8080/user/login'
            : 'http://localhost:8080/user/register';

        try {
            // 1. Validation (chỉ áp dụng cho Register)
            if (!isLogin && formData.password !== formData.confirmPassword) {
                throw new Error("Mật khẩu xác nhận không khớp.");
            }

            // 2. Chuẩn bị body gửi đi
            let bodyData: any;
            console.log("formData", formData);

            if (isLogin) {
                bodyData = {
                    username: formData.username.trim(),
                    password: formData.password
                };
            } else {
                // Register: loại bỏ confirmPassword trước khi gửi
                const { confirmPassword, ...rest } = formData;
                bodyData = {
                    ...rest,
                    username: rest.username.trim(),
                    email: rest.email.trim(),
                    gender: rest.gender.toLowerCase() // khớp DB
                    // phone: rest.phone || null // nếu sau này dùng
                };
            }
            console.log("bodyData", bodyData);

            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyData)
            });

            console.log("Response status:", response);

            if (!response.ok) {
                const errText = await response.text();
                throw new Error(
                    errText || (isLogin
                        ? "Sai tài khoản hoặc mật khẩu."
                        : "Đăng ký thất bại.")
                );
            }

            if (isLogin) {
                // LOGIN → BE có trả JSON
                const data = await response.json();

                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.username);
                localStorage.setItem("role", data.role);

                toast.success(`Đăng nhập thành công! Chào mừng ${data.username}`);
                onLoginSuccess(data);
                onClose();
            } else {
                // REGISTER → KHÔNG parse JSON
                toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
                onSwitchMode("login");
            }

        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (!open) return null;

//     return (
//         <div className="modal" onClick={onClose} role="dialog" aria-modal="true">
//             <div className="modal__dialog" onClick={prevent}>
//                 <button className="modal__close" onClick={onClose} aria-label="Đóng">×</button>
//
//                 <div className="modal__grid">
//                     {/* Cột trái: ảnh + logo */}
//                     <div className="modal__cover">
//                         <div className="modal__cover-overlay" />
//                         <div className="modal__cover-brand">
//                             <img src={LogoMovie} alt="RoPhim" />
//                         </div>
//                     </div>
//
//                     {/* Cột phải: form */}
//                     <div className="modal__panel">
//                         <h3 className="modal__title">{title}</h3>
//                         {isLogin ? (
//                             <p className="modal__sub">
//                                 Nếu bạn chưa có tài khoản,{" "}
//                                 <a
//                                     href="#"
//                                     onClick={(e) => { e.preventDefault(); onSwitchMode("register"); }}
//                                 >
//                                     đăng ký ngay
//                                 </a>
//                             </p>
//                         ) : (
//                             <p className="modal__sub">
//                                 Nếu bạn đã có tài khoản,{" "}
//                                 <a
//                                     href="#"
//                                     onClick={(e) => { e.preventDefault(); onSwitchMode("login"); }}
//                                 >
//                                     đăng nhập
//                                 </a>
//                             </p>
//                         )}
//
//                         <form className="modal__form" onSubmit={handleSubmit}>
//                             {/* Nếu là đăng ký thì có thêm tên hiển thị */}
//                             {!isLogin && (
//                                 <label className="modal__field">
//                                     <input type="text" placeholder="Tên hiển thị" required />
//                                 </label>
//                             )}
//
//                             <label className="modal__field">
//                                 <input type="email" placeholder="Email" required />
//                             </label>
//
//                             <label className="modal__field">
//                                 <input type="password" placeholder="Mật khẩu" required />
//                             </label>
//
//                             {/* Nếu là đăng ký: xác nhận mật khẩu */}
//                             {!isLogin && (
//                                 <label className="modal__field">
//                                     <input type="password" placeholder="Nhập lại mật khẩu" required />
//                                 </label>
//                             )}
//
//                             {/* Captcha mock */}
//                             <div className="modal__captcha">
//                                 <span className="okdot">✔</span>
//                                 <div className="oktext">Thành công!</div>
//                                 <div className="provider">CLOUDFLARE</div>
//                             </div>
//
//                             <button className="modal__submit" type="submit" disabled={isLoading}>
//                                 {isLoading ? "Đang xử lý..." : submitText}
//                             </button>
//
//                             {isLogin && (
//                                 <>
//                                     <div className="modal__hint">
//                                         <a href="#">Quên mật khẩu?</a>
//                                     </div>
//                                     <button type="button" className="modal__google">
//                                         <img
//                                             alt=""
//                                             src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
//                                         />
//                                         Đăng nhập bằng Google
//                                     </button>
//                                 </>
//                             )}
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

    return (
        <div className="modal" onClick={onClose} role="dialog" aria-modal="true">
            <div className="modal__dialog" onClick={prevent}>
                <button className="modal__close" onClick={onClose} aria-label="Đóng">×</button>

                <div className="modal__grid">
                    {/* CỘT TRÁI: ẢNH & LOGO */}
                    <div className="modal__cover">
                        <div className="modal__cover-overlay" />
                        <div className="modal__cover-brand">
                            <img src={LogoMovie} alt="QTQPhim" />
                            <p>Thế giới phim trong tầm tay</p>
                        </div>
                    </div>

                    {/* CỘT PHẢI: FORM */}
                    <div className="modal__panel">
                        <h3 className="modal__title">{title}</h3>
                        <p className="modal__sub">
                            {isLogin ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
                            <a href="#" onClick={(e) => { e.preventDefault(); onSwitchMode(isLogin ? "register" : "login"); }}>
                                {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
                            </a>
                        </p>

                        {error && <div className="auth-error-msg">{error}</div>}

                        <form className="modal__form" onSubmit={handleSubmit}>
                            {/* --- Các trường luôn có (Username & Password) --- */}
                            <label className="modal__field">
                                <input
                                    type="text" name="username" placeholder="Tên đăng nhập" required
                                    value={formData.username} onChange={handleChange} // ✅ Liên kết State
                                />
                            </label>

                            <label className="modal__field">
                                <input
                                    type="password" name="password" placeholder="Mật khẩu" required
                                    value={formData.password} onChange={handleChange} // ✅ Liên kết State
                                />
                            </label>

                            {/* --- FORM ĐĂNG KÝ (Hiện thêm các trường) --- */}
                            {!isLogin && (
                                <>
                                    <label className="modal__field">
                                        <input type="password" name="confirmPassword" placeholder="Nhập lại mật khẩu" required
                                               value={formData.confirmPassword} onChange={handleChange} />
                                    </label>
                                    <label className="modal__field">
                                        <input type="text" name="fullName" placeholder="Họ và tên" required value={formData.fullName} onChange={handleChange} />
                                    </label>
                                    <label className="modal__field">
                                        <input type="email" name="email" placeholder="Email" required value={formData.email} onChange={handleChange} />
                                    </label>
                                    <label className="modal__field">
                                        <input type="text" name="phone" placeholder="Số điện thoại" required value={formData.phone} onChange={handleChange} />
                                    </label>
                                    <div className="modal__row">
                                        <label className="modal__field">
                                            <input type="date" name="dateOfBirth" required value={formData.dateOfBirth} onChange={handleChange} />
                                        </label>
                                        <label className="modal__field">
                                            <select name="gender" value={formData.gender} onChange={handleChange}>
                                                <option value="male">Nam</option>
                                                <option value="female">Nữ</option>
                                                <option value="other">Khác</option>
                                            </select>
                                        </label>
                                    </div>
                                </>
                            )}

                            <button className="modal__submit" type="submit" disabled={isLoading}>
                                {isLoading ? "Đang xử lý..." : (isLogin ? "Đăng nhập" : "Đăng ký")}
                            </button>

                            {isLogin && (
                                <>
                                    <div className="modal__hint">
                                        <a href="#">Quên mật khẩu?</a>
                                    </div>
                                    {/*<button type="button" className="modal__google">*/}
                                    {/*    <img*/}
                                    {/*        alt=""*/}
                                    {/*        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"*/}
                                    {/*    />*/}
                                    {/*    Đăng nhập bằng Google*/}
                                    {/*</button>*/}
                                </>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

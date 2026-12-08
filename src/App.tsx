import './App.scss'
import {Header} from "./components/Header.tsx";
import {Home} from "./pages/Home.tsx";
import {Footer} from "./pages/Footer.tsx";
import {Route, Routes, useLocation} from "react-router-dom";
import {CategoryPage} from "./components/CategoryPage.tsx";
import {WatchPage} from "./pages/WatchPage.tsx";
import {FavoritePage} from "./pages/FavoritePage.tsx";
import {ProfilePage} from "./pages/ProfilePage.tsx";
import {ActorDetailPage} from "./pages/ActorDetailPage.tsx";
import {HistoryPage} from "./pages/HistoryPage.tsx";
import {AdminPage} from "./pages/AdminPage.tsx";
import {UsersPage} from "./pages/UsersPage.tsx";
import {StatsPage} from "./pages/StatsPage.tsx";
import {ToastContainer} from "react-toastify";
import {ProtectedRoute} from "./components/ProtectedRoute.tsx";
import {AdminRoute} from "./components/admin/AdminRoute.tsx";
import ChatbotWidget from "./components/ChatbotWidget.tsx";
import {CommentsPage} from "./components/admin/CommentsPage.tsx";
import {WatchPartyPage} from "./pages/WatchPartyPage.tsx";

function App() {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');
    const isXemChung = location.pathname.startsWith('/party');

  return (
    <>
        {!isAdminRoute && <Header />}
        <ToastContainer />

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/phim-le" element={<CategoryPage />} />
            <Route path="/phim-bo" element={<CategoryPage />} />

            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/country/:slugCountry" element={<CategoryPage />} />
            <Route path="/chu-de/:slugChuDe" element={<CategoryPage />} />
            <Route path="/xem-phim/:slug" element={<WatchPage />} />
            <Route path="/dien-vien/:slug" element={<ActorDetailPage />} />
            <Route path="/party/:roomId" element={<WatchPartyPage />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/user/favorite" element={<FavoritePage />} />
                <Route path="/user/profile" element={<ProfilePage />} />
                <Route path="/user/history" element={<HistoryPage />} />
            </Route>

            <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/admin/users" element={<UsersPage />} />
                <Route path="/admin/stats" element={<StatsPage />} />
                <Route path="/admin/comments" element={<CommentsPage />} />
            </Route>
        </Routes>
        {/*{!isAdminRoute && <Footer />}*/}
        {(!isAdminRoute && !isXemChung )&& (
            <>
                {/*<div className="app-page">*/}
                    <ChatbotWidget />
                    <Footer />
                {/*</div>*/}
            </>
        )}
    </>
  )
}

export default App

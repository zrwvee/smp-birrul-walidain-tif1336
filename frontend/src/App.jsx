// frontend/src/App.jsx
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProfilPage from "./pages/ProfilPage";
import LayananListPage from "./pages/LayananListPage";
import LayananDetailPage from "./pages/LayananDetailPage";
import BeritaListPage from "./pages/BeritaListPage";
import BeritaDetailPage from "./pages/BeritaDetailPage";
import Galeri from "./pages/Galeri";
import AgendaPage from "./pages/AgendaPage";
import KontakPage from "./pages/KontakPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/profil" element={<ProfilPage />} />
          <Route path="/layanan" element={<LayananListPage />} />
          <Route path="/layanan/:slug" element={<LayananDetailPage />} />
          <Route path="/berita" element={<BeritaListPage />} />
          <Route path="/berita/:slug" element={<BeritaDetailPage />} />
          <Route path="/agenda" element={<AgendaPage />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/kontak" element={<KontakPage />} />
          <Route path="/masuk" element={<LoginPage />} />
          <Route path="/kelola" element={<DashboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

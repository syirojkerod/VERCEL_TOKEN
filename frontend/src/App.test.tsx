import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProfilSekolahPage from "./pages/ProfilSekolahPage";
import SejarahPage from "./pages/SejarahPage";
import VisiMisiPage from "./pages/VisiMisiPage";
import StrukturOrganisasiPage from "./pages/StrukturOrganisasiPage";
import PrestasiPage from "./pages/PrestasiPage";
import EkstrakurikulerPage from "./pages/EkstrakurikulerPage";
import PendaftaranPage from "./pages/PendaftaranPage";
import FasilitasPage from "./pages/FasilitasPage";
import AdminDashboard from "./pages/AdminDashboard";
import BeritaPage from "./pages/BeritaPage";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/profil-sekolah" element={<ProfilSekolahPage />} />
            <Route path="/profil-sekolah/sejarah" element={<SejarahPage />} />
            <Route path="/profil-sekolah/visi-misi" element={<VisiMisiPage />} />
            <Route path="/profil-sekolah/struktur-organisasi" element={<StrukturOrganisasiPage />} />
            <Route path="/prestasi" element={<PrestasiPage />} />
            <Route path="/ekstrakurikuler" element={<EkstrakurikulerPage />} />
            <Route path="/pendaftaran" element={<PendaftaranPage />} />
            <Route path="/fasilitas" element={<FasilitasPage />} />
            <Route path="/berita" element={<BeritaPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProfilSekolahPage from "./pages/ProfilSekolahPage";
import SejarahPage from "./pages/SejarahPage";
import VisiMisiPage from "./pages/VisiMisiPage";
import TujuanSekolahPage from "./pages/TujuanSekolahPage";
import StrukturOrganisasiPage from "./pages/StrukturOrganisasiPage";
import PrestasiPage from "./pages/PrestasiPage";
import FasilitasPage from "./pages/FasilitasPage";
import EkstrakurikulerPage from "./pages/EkstrakurikulerPage";
import PendaftaranPage from "./pages/PendaftaranPage";
import PendaftaranFormPage from "./pages/PendaftaranFormPage";
import BeritaPage from "./pages/BeritaPage";
import AdminDashboard from "./pages/AdminDashboard";
import ProgramSekolahPage from "./pages/ProgramSekolahPage";

function App() {
  console.log("App rendered");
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
            <Route path="/profil-sekolah/tujuan-sekolah" element={<TujuanSekolahPage />} />
            <Route path="/profil-sekolah/struktur-organisasi" element={<StrukturOrganisasiPage />} />
            <Route path="/program-sekolah" element={<ProgramSekolahPage />} />
            <Route path="/prestasi" element={<PrestasiPage />} />
            <Route path="/fasilitas" element={<FasilitasPage />} />
            <Route path="/ekstrakurikuler" element={<EkstrakurikulerPage />} />
            <Route path="/pendaftaran" element={<PendaftaranPage />} />
            <Route path="/pendaftaran/form" element={<PendaftaranFormPage />} />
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
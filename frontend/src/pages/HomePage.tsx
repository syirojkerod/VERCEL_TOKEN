import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Users, Trophy, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";

const HomePage = () => {
  const navigate = useNavigate();
  const images = ["/generated/Gedung.jpg", "/generated/Lapangan.jpeg"];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 9000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      <section className="relative h-auto text-center shadow-lg">
        <style>{`
          .hero-slide{position:absolute;inset:0;background-size:cover;background-position:center;transition:opacity 1.5s ease-in-out}
          .hero-dim{position:absolute;inset:0;background:rgba(0,0,0,0.45)}
          @keyframes curtainUp{from{transform:translateY(50%) scaleY(0.95);opacity:0}to{transform:translateY(0) scaleY(1);opacity:1}}
          .curtain{animation:curtainUp 1500ms ease-out both}
        `}</style>

        {images.map((src, i) => (
          <div
            key={src}
            className="hero-slide"
            style={{
              backgroundImage: `url('${src}')`,
              opacity: i === idx ? 1 : 0,
              zIndex: i === idx ? 10 : 5,
              height: 520,
            }}
          />
        ))}

        <div className="hero-dim" />

        <div className="relative z-20 py-28 px-6">
          <div className="max-w-4xl mx-auto text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 curtain" style={{animationDelay:'300ms'}}>
              Selamat Datang di SMP Muhammadiyah 1 Kebumen
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-3xl mx-auto curtain" style={{animationDelay:'800ms'}}>
              Membangun generasi unggul, berakhlak mulia, dan berprestasi untuk masa depan yang gemilang.
            </p>
            <div className="flex items-center justify-center gap-4 curtain" style={{animationDelay:'1200ms'}}>
              <Link
                to="/pendaftaran"
                className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 transition shadow-md"
              >
                Daftar Tahun Ajaran 2026/2027
              </Link>
              <Link
                to="/profil-sekolah"
                className="border border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-blue-900 transition"
              >
                Lihat Profil Sekolah
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10 text-blue-900">Mengapa Memilih Kami?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div
              onClick={() => navigate("/ekstrakurikuler")}
              className="bg-white shadow-md p-6 rounded-lg hover:shadow-xl cursor-pointer transition flex flex-col items-center"
            >
              <GraduationCap className="h-12 w-12 text-blue-900 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Pendidikan Berkualitas</h3>
              <p className="text-gray-600">Kurikulum terkini dengan metode pembelajaran inovatif.</p>
            </div>

            <div
              onClick={() => navigate("/profil-sekolah/struktur-organisasi")}
              className="bg-white shadow-md p-6 rounded-lg hover:shadow-xl cursor-pointer transition flex flex-col items-center"
            >
              <Users className="h-12 w-12 text-blue-900 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Tenaga Pengajar Profesional</h3>
              <p className="text-gray-600">Guru berpengalaman dan berdedikasi tinggi.</p>
            </div>

            <div
              onClick={() => navigate("/prestasi")}
              className="bg-white shadow-md p-6 rounded-lg hover:shadow-xl cursor-pointer transition flex flex-col items-center"
            >
              <Trophy className="h-12 w-12 text-blue-900 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Prestasi Gemilang</h3>
              <p className="text-gray-600">Berbagai penghargaan tingkat nasional dan internasional.</p>
            </div>

            <div
              onClick={() => navigate("/fasilitas")}
              className="bg-white shadow-md p-6 rounded-lg hover:shadow-xl cursor-pointer transition flex flex-col items-center"
            >
              <BookOpen className="h-12 w-12 text-blue-900 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Fasilitas Lengkap</h3>
              <p className="text-gray-600">Laboratorium, perpustakaan, dan sarana olahraga modern.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
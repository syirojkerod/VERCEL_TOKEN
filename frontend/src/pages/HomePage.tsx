import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Users, Trophy, BookOpen } from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="bg-blue-900 bg-cover bg-center text-white py-32 text-center shadow-lg">
        <div className="bg-blue-900 bg-opacity-70 p-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Selamat Datang di SMP Muhammadiyah 1 Kebumen
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Membangun generasi unggul, berakhlak mulia, dan berprestasi untuk masa depan yang gemilang.
          </p>
          <Link
            to="/pendaftaran"
            className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 transition"
          >
            Daftar Tahun Ajaran 2026/2027
          </Link>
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
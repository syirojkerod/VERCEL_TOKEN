import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Pendidikan Berkualitas",
      desc: "Kurikulum terkini dengan metode pembelajaran inovatif.",
      image: "/generated/academic-achievement.dim_600x400.jpg",
      path: "/ekstrakurikuler",
    },
    {
      title: "Tenaga Pengajar Profesional",
      desc: "Guru berpengalaman dan berdedikasi tinggi.",
      image: "/generated/teachers-group.dim_800x600.jpg",
      path: "/profil-sekolah/struktur-organisasi",
    },
    {
      title: "Prestasi Gemilang",
      desc: "Berbagai penghargaan tingkat nasional dan internasional.",
      image: "/generated/science-competition.dim_600x400.jpg",
      path: "/prestasi",
    },
    {
      title: "Fasilitas Lengkap",
      desc: "Laboratorium, perpustakaan, dan sarana olahraga modern.",
      image: "/generated/ruang-kelas-ac.dim_600x400.jpg",
      path: "/fasilitas",
    },
  ];

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl text-blue-900 font-bold text-center mb-10">
        Dashboard Admin
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card) => (
          <div
            key={card.title}
            onClick={() => navigate(card.path)}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-2xl cursor-pointer transition"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold text-blue-900 mb-2">
                {card.title}
              </h2>
              <p className="text-gray-600">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
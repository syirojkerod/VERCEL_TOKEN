import { useQuery } from "@tanstack/react-query";
import { getAllNewsEntries } from "../hooks/useQueries";

const BeritaPage = () => {
  const { data: newsEntries } = useQuery({
    queryKey: ["newsEntries"],
    queryFn: getAllNewsEntries,
  });

  const defaultNews = [
    {
      id: "1",
      title: "Penerimaan Siswa Baru 2026/2027 Telah Dibuka!",
      content:
        "SMP Muhammadiyah 1 Kebumen membuka pendaftaran bagi calon siswa baru tahun ajaran 2026/2027. Pendaftaran dapat dilakukan secara online maupun langsung di sekolah.",
      date: Date.now(),
    },
    {
      id: "2",
      title: "SMP Muhammadiyah 1 Kebumen Juara Umum Lomba Sains Kabupaten",
      content:
        "Dengan semangat belajar yang tinggi, tim SMP Muhammadiyah 1 Kebumen sukses meraih Juara Umum Lomba Sains Tingkat Kabupaten 2025.",
      date: Date.now() - 86400000,
    },
  ];

  const displayedNews =
    newsEntries && newsEntries.length > 0 ? newsEntries : defaultNews;

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Berita dan Pengumuman
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedNews.map((news: any) => (
          <div
            key={news.id}
            className="bg-white shadow-md hover:shadow-xl rounded-lg transition overflow-hidden"
          >
            <div className="p-6">
              <div className="text-sm text-gray-500 mb-2">
                {new Date(news.date).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
              <h3 className="text-xl font-semibold text-blue-900 mb-3">
                {news.title}
              </h3>
              <p className="text-gray-700 line-clamp-4">{news.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BeritaPage;
import { useQuery } from "@tanstack/react-query";
import { getSchoolProfile } from "../hooks/useQueries";

const TujuanSekolahPage = () => {
  const { isLoading, isError, error } = useQuery({
    queryKey: ["schoolProfile"],
    queryFn: getSchoolProfile,
  });

  const defaultTujuan = [
    "Menghasilkan peserta didik yang beriman dan bertakwa kepada Tuhan Yang Maha Esa",
    "Mengembangkan potensi akademik dan non-akademik peserta didik secara optimal",
    "Menciptakan lingkungan belajar yang aman, nyaman, dan kondusif",
    "Membina peserta didik yang memiliki karakter mulia dan berakhlak baik",
    "Mencetak generasi yang kompetitif dan siap bersaing di era global",
  ];

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Tujuan Sekolah SMP Muhammadiyah 1 Kebumen
      </h1>

      {isLoading ? (
        <p className="text-center">Memuat data tujuan sekolah...</p>
      ) : isError ? (
        <p className="text-center text-red-600">Error memuat data: {error?.message}</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-50 rounded-lg p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-blue-900 mb-6">Tujuan Umum</h2>
            <ul className="space-y-4">
              {defaultTujuan.map((tujuan, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-900 font-bold mr-4">{index + 1}.</span>
                  <p>{tujuan}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-green-50 rounded-lg p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-green-900 mb-6">Tujuan Khusus</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-green-900 font-bold mr-4">•</span>
                <p>Meningkatkan prestasi akademik melalui pembelajaran inovatif</p>
              </li>
              <li className="flex items-start">
                <span className="text-green-900 font-bold mr-4">•</span>
                <p>Mengembangkan keterampilan sosial dan emosional peserta didik</p>
              </li>
              <li className="flex items-start">
                <span className="text-green-900 font-bold mr-4">•</span>
                <p>Memfasilitasi pengembangan bakat dan minat melalui ekstrakurikuler</p>
              </li>
              <li className="flex items-start">
                <span className="text-green-900 font-bold mr-4">•</span>
                <p>Membentuk peserta didik yang disiplin dan bertanggung jawab</p>
              </li>
              <li className="flex items-start">
                <span className="text-green-900 font-bold mr-4">•</span>
                <p>Meningkatkan kemitraan dengan orang tua dan masyarakat</p>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default TujuanSekolahPage;
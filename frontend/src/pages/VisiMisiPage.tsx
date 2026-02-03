import { useQuery } from "@tanstack/react-query";
import { getVisionMission } from "../hooks/useQueries";

const VisiMisiPage = () => {
  const { data: visionMission } = useQuery({
    queryKey: ["visionMission"],
    queryFn: getVisionMission,
  });

  const defaultVision = `
Berakhlak Mulia
Mendidik siswa agar menjadi generasi dengan akhlak yang baik.
Disiplin, Berprestasi
Mengedepankan kedisiplinan sehingga tercipta generasi yang berprestasi.
Berwawasan Lingkungan
Mengajarkan kepedulian terhadap lingkungan sekitar sebagai bentuk makhluk sosial.
  `;

  const defaultMissions = [
    "Mendorong aktivitas dan kreativitas secara optimal kepada seluruh warga sekolah terutama para siswa.",
    "Mengoptimalkan pembelajaran dalanı rangka meningkatkan keterampilan siswa supaya mereka memiliki prestasi yang dapat dibanggakan.",
    "Melaksanakan pembelajaran dan bimbingan secara efektif sehingga kecerdasan siswa terus diasah agar terciptanya kecerdasan intelektual,spiritual, sosial dan emosional yang mantap.",
    "Menciptakan suasana pembelajaran yang aktif, inovatif, kreatif, efektif, dan menyenangkan (PAIKEM), tanpa takut salah, dan demokratis.",
    "Antusias terhadap perkembangan dan kemajuan ilmu pengetahuan dan teknologi.",
    "Menanamkan cinta kebersihan dan keindahan kepada semua komponen sekolah.",
    "Mengembangkan budaya gemar membaca, rasa ingin tahu, bertoleransi, demokratis, bekerjasama, saling menghargai, disiplin, jujur, kerja keras, kreatif, dan mandiri.",
    "Menimbulkan penghayatan yang dalam dan pengamalan yang tinggi terhadap ajaran agama (Religi) sehingga tercipta kematangan dalam berpikir dan bertindak.",
    "Membiasakan budaya cinta lingkungan dan penghijauan",
  ];

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800 leading-relaxed">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Visi dan Misi Sekolah
      </h1>

      <div className="bg-white shadow-md rounded-lg p-8 md:p-12">
        <h2 className="text-2xl font-semibold text-blue-800 mb-4">Visi Sekolah</h2>
        <p className="whitespace-pre-line mb-8 text-lg">
          {visionMission?.vision || defaultVision}
        </p>

        <h2 className="text-2xl font-semibold text-blue-800 mb-4">Misi Sekolah</h2>
        <div className="space-y-3 text-lg leading-relaxed">
          {(visionMission?.missions?.length ? visionMission.missions : defaultMissions).map(
            (misi: string, index: number) => (
              <p key={index} className="text-justify">{misi}</p>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default VisiMisiPage;
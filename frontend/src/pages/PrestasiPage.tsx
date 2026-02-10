import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllAchievements } from "../hooks/useQueries";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const PrestasiPage = () => {
  const [open, setOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const { data: achievements } = useQuery({
    queryKey: ["achievements"],
    queryFn: getAllAchievements,
  });

  const defaultAchievements = [
    {
      id: "1",
      competitionName: "MUHAMMAD MICHEL SETIAWAN — Kejuaraan Daerah Tapak Suci Putra Muhammadiyah",
      ranking: "Meraih Mendali Perunggu",
      year: 2025,
      photo: "/generated/mendali perunggu.jpg",
    },
    {
      id: "2",
      competitionName: "MUKHAMMAD RIDHO ARIFIN — Pekan Olahraga Daerah (POPDA) Catur, Tingkat Kabupaten Kebumen",
      ranking: "Juara 1",
      year: 2025,
      photo: "/generated/juara1.jpg",
    },
    {
      id: "3",
      competitionName: "MUHAMMAD MICHEL SETIAWAN — Pekan Olahraga Daerah (POPDA) Pencak Silat, Tingkat Kabupaten Kebumen",
      ranking: "Juara 3",
      year: 2025,
      photo: "/generated/juara3.jpg",
    },
    {
      id: "4",
      competitionName: "MUHAMMAD MICHEL SETIAWAN — Tapak Suci National Championship VII, Universitas Muhammadiyah Yogyakarta",
      ranking: "Juara 2",
      year: 2025,
      photo: "/generated/juara2.jpg",
    },
    {
      id: "5",
      competitionName: "MICHEL S & ANGELICA — Al Falah Pencak Silat Championship 2",
      ranking: "Juara 1 & Juara 3",
      year: 2026,
      photo: "/generated/juara1dan2.jpg",
    },
    {
      id: "6",
      competitionName: "MUHAMMAD MICHEL SETIAWAN — Tapak Suci National Championship VII, Universitas Muhammadiyah Yogyakarta",
      ranking: "Juara 2",
      year: 2025,
      photo: "/generated/juara1dan2.jpg",
    },
  ];

  const dataToShow = achievements && achievements.length > 0 ? achievements : defaultAchievements;

  // Tambahkan kolom ekstra yang berisi foto khusus dari build/generated
  const extraAchievement = {
    id: "extra-juara1dan2",
    competitionName: "MICHEL S & ANGELICA\nAL FALAH PENCAK SILAT CHAMPIONSHIP 2",
    ranking: "Juara 1 & Juara 3",
    year: 2026,
    photo: "/generated/juara1dan2.jpg",
  };

  const itemsToShow = [...dataToShow, extraAchievement];

  const getPhotoSrc = (achievement: any) => {
    const toSrc = (p: string) => encodeURI(p);
    if (!achievement) return toSrc("/generated/juara1.jpg");
    if (achievement.ranking && typeof achievement.ranking === 'string' && achievement.ranking.toLowerCase().includes('mendali')) {
      return toSrc("/generated/mendali perunggu.jpg");
    }
    if (typeof achievement.photo === "string" && achievement.photo.trim() !== "") return toSrc(achievement.photo);
    if (achievement.photo && typeof achievement.photo.url === "string") return toSrc(achievement.photo.url);
    return toSrc("/generated/juara1.jpg");
  };

  const renderCompetitionName = (name: any) => {
    if (typeof name === 'string' && name.includes('\n')) {
      return (
        <h3 className="text-xl font-semibold text-blue-900">
          {name.split('\n').map((line: string, i: number) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h3>
      );
    }
    return (
      <h3 className="text-xl font-semibold text-blue-900">{name}</h3>
    );
  };

  const lightboxImages = itemsToShow.map((achievement: any) => ({
    src: getPhotoSrc(achievement),
    title: achievement.competitionName,
  }));

  const handleAchievementImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://via.placeholder.com/600x400?text=Foto+Tidak+Tersedia";
  };

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setOpen(true);
  };

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Prestasi Sekolah
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {itemsToShow.map((achievement: any, index: number) => (
          <div
            key={achievement.id}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition cursor-pointer"
            onClick={() => handleImageClick(index)}
          >
            <img
              src={getPhotoSrc(achievement)}
              alt={achievement.competitionName}
              onError={handleAchievementImageError}
              className="h-56 w-full object-cover hover:opacity-80 transition"
            />
            <div className="p-4">
              {renderCompetitionName(achievement.competitionName)}
              <p className="text-gray-600">{achievement.ranking}</p>
              <p className="text-gray-500 text-sm">Tahun {achievement.year}</p>
            </div>
          </div>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={lightboxImages}
        index={selectedImageIndex}
      />
    </div>
  );
};

export default PrestasiPage;
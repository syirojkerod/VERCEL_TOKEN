import { useQuery } from "@tanstack/react-query";
import { getSchoolProfile } from "../hooks/useQueries";
import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const ProgramSekolahPage = () => {
  const [open, setOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const { data: school } = useQuery({
    queryKey: ["schoolProfile"],
    queryFn: getSchoolProfile,
  });

  const programs =
    school?.programs || [
      { key: "sholat_duha", title: "Sholat Duha Bersama" },
      { key: "hafalan_juz30", title: "Hafalan Juz 30" },
      { key: "sholat_dzuhur", title: "Sholat Dzuhur Berjamaah" },
      { key: "ict", title: "Information Communication Technology (ICT)" },
    ];

  const lightboxImages = programs.map((prog: any) => ({
    src: prog.photo || `/generated/${prog.key}.svg`,
    title: prog.title,
  }));

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setOpen(true);
  };

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-10">
        Program Sekolah
      </h1>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((prog: any, index: number) => (
            <div
              key={prog.key}
              className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center text-center cursor-pointer hover:shadow-lg transition"
              onClick={() => handleImageClick(index)}
            >
              <div className="w-full h-40 bg-gray-100 rounded-md overflow-hidden flex items-center justify-center mb-3 hover:opacity-80 transition">
                <img
                  src={prog.photo || `/generated/${prog.key}.svg`}
                  alt={prog.title}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="font-semibold text-blue-900 text-lg">{prog.title}</div>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={lightboxImages}
        index={selectedImageIndex}
      />
    </div>
  );};

export default ProgramSekolahPage;
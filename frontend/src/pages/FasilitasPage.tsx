import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllFacilities } from "../hooks/useQueries";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const FasilitasPage = () => {
  const [open, setOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const { data: facilities } = useQuery({
    queryKey: ["facilities"],
    queryFn: getAllFacilities,
  });

  const defaultFacilities = [
    { id: "1", name: "Gedung Strategis", description: "Letak gedung strategis di pusat kota Kebumen.", photo: "/generated/Gedung.jpg" },
    { id: "2", name: "Ruang Kelas Ber-AC", description: "Semua ruang kelas dilengkapi dengan pendingin udara untuk kenyamanan belajar.", photo: "/generated/AC.jpg" },
    { id: "3", name: "Laboratorium IPA", description: "Fasilitas laboratorium IPA lengkap untuk kegiatan praktik siswa.", photo: "/generated/science-competition.dim_600x400.jpg" },
    { id: "4", name: "Laboratorium Komputer", description: "Mendukung pembelajaran berbasis digital dengan jaringan internet cepat.", photo: "/generated/Lab Komputer.jpeg" },
    { id: "5", name: "Perpustakaan", description: "Menyediakan koleksi buku lengkap untuk menunjang kegiatan belajar.", photo: "/generated/art-club.dim_600x400.jpg" },
    { id: "6", name: "Lapangan Olahraga", description: "Area untuk kegiatan olahraga seperti basket, voli, dan futsal.", photo: "/generated/Lapangan.jpeg" },
    { id: "7", name: "Proyektor", description: "Fasilitas proyektor untuk mendukung kegiatan pembelajaran interaktif di ruang kelas.", photo: "/generated/Proyektor.jpg" },
  ];

  const dataToShow = facilities && facilities.length > 0 ? facilities : defaultFacilities;

  const lightboxImages = dataToShow.map((facility: any) => ({
    src: typeof facility.photo === "string" ? facility.photo : facility.photo?.url,
    title: facility.name,
  }));

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setOpen(true);
  };

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Fasilitas Sekolah
      </h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {dataToShow.map((facility: any, index: number) => (
          <div key={facility.id} className="bg-white rounded-lg shadow-md hover:shadow-xl overflow-hidden transition cursor-pointer" onClick={() => handleImageClick(index)}>
            <img
              src={typeof facility.photo === "string" ? facility.photo : facility.photo?.url}
              alt={facility.name}
              className="w-full h-52 object-cover hover:opacity-80 transition"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-blue-900 mb-2">{facility.name}</h3>
              <p className="text-gray-700">{facility.description}</p>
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

export default FasilitasPage;
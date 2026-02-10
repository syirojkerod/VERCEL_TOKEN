import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getSchoolProfile } from "../hooks/useQueries";

const PendaftaranPage = () => {
  const { data: school, isLoading, isError, error } = useQuery({
    queryKey: ["schoolProfile"],
    queryFn: getSchoolProfile,
  });

  const registrationInfo = {
    tahunAjaran: "2026/2027",
    periodePendaftaran: "1 Januari 2026 - 31 Maret 2026",
  };

  const pamphletImage = "/generated/pamflet spmb.jpg";

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://via.placeholder.com/400x600?text=Pamflet+Pendaftaran";
  };

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">       
        Informasi Pendaftaran Siswa Baru
      </h1>

      <div className="flex flex-col md:flex-row md:space-x-6 items-start mb-12">
        <div className="md:w-1/2 flex flex-col items-center">
          <img
            src={pamphletImage}
            alt="Pamflet Pendaftaran"
            onError={handleImageError}
            className="rounded-lg shadow-md mb-4 w-full md:w-auto object-cover"
          />
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScDkAdSFXlnX44L_8ISAXsr7RKIYjKn8QNJ9bGzDSRw8hDElA/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-2xl font-extrabold text-white bg-green-600 hover:bg-green-700 px-6 py-2 rounded-full"
          >
            DAFTAR SEKARANG
          </a>
        </div>

        <div className="md:w-1/2 space-y-4 text-lg">
          <div className="bg-white p-4 rounded shadow-sm">
            <h2 className="text-2xl font-semibold text-blue-900 text-center">Tahun Ajaran 2026/2027</h2>                                                        
            <div className="mt-4">
              <p className="text-center font-bold">Periode Pendaftaran:</p>     

              <div className="mt-3 space-y-4">
                <div className="text-center">
                  <p className="font-bold">Gelombang 1</p>
                  <p className="text-center">2 Februari - 31 Maret 2026</p>     
                </div>

                <div className="text-center">
                  <p className="font-bold">Gelombang 2</p>
                  <p className="text-center">1 April - 31 Mei 2026</p>
                </div>

                <div className="text-center">
                  <p className="font-bold">Gelombang 3</p>
                  <p className="text-center">1 Juni - Kuota Terpenuhi</p>       
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-900 mt-6">Persyaratan</h2>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Surat Keterangan Lulus ASLI</li>
              <li>Surat Keterangan Nilai Raport ASLI</li>
              <li>Foto Copy Surat Keterangan Lulus 1 Lembar</li>
              <li>Foto Copy Surat Keterangan Nilai Raport 1 Lembar</li>
              <li>Foto Copy Ijazah 1 Lembar</li>
              <li>Foto Copy Nomor Induk Siswa Nasional 1 Lembar</li>
              <li>Foto Copy Akte Kelahiran 1 Lembar</li>
              <li>Foto Copy Kartu Keluarga 1 Lembar</li>
              <li>Pas Foto 3x4 3 Lembar</li>
              <li>Sertifikat Kejuaraan 1 Lembar</li>
              <li>Foto Copy Kartu Indonesia Pintar 1 Lembar</li>
              <li>Surat Keterangan Tidak Mampu 1 Lembar</li>
              <li>Data Terpadu Kesejahteraan Sosial 1 Lembar</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 shadow-inner">
        <h2 className="text-2xl font-semibold text-blue-900 mb-4">Informasi Lebih Lanjut</h2>
        {isLoading ? (
          <p>Memuat data kontak sekolah...</p>
        ) : isError ? (
          <p className="text-red-600">Error memuat data sekolah: {error?.message || "Terjadi kesalahan"}</p>
        ) : school ? (
          <div className="space-y-1">
            <p>
              <strong>Alamat:</strong> {school.address || "Tidak tersedia"}     
            </p>
            <p>
              <strong>Telepon:</strong> {school.phone || "Tidak tersedia"}      
            </p>
            <p>
              <strong>Email:</strong> {school.email || "Tidak tersedia"}        
            </p>
            <div className="flex space-x-4 mt-2">
              {school.instagram && (
                <a
                  href={school.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:text-pink-700 font-medium"     
                >
                  Instagram
                </a>
              )}
              {school.youtube && (
                <a
                  href={school.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 hover:text-red-800 font-medium"       
                >
                  YouTube
                </a>
              )}
            </div>
          </div>
        ) : (
          <p>Data sekolah tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
};

export default PendaftaranPage;


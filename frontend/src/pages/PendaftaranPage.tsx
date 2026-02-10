import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSchoolProfile } from "../hooks/useQueries";

const PendaftaranPage: React.FC = () => {
  const { data: school, isLoading, isError, error } = useQuery({
    queryKey: ["schoolProfile"],
    queryFn: getSchoolProfile,
  });

  const [pamphletImage] = useState<string>("/generated/pamflet%20spmb.jpg");

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://via.placeholder.com/400x600?text=Pamflet+Pendaftaran";
  };

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Informasi Pendaftaran Siswa Baru
      </h1>

      <div className="flex flex-col md:flex-row md:space-x-2 items-start mb-12">
        <div className="md:w-full space-y-4 text-lg">
          <div className="bg-white p-4 rounded shadow-sm md:flex md:items-start md:space-x-6">
            <div className="md:flex-1">
              <h2 className="text-2xl font-semibold text-blue-900">Tahun Ajaran 2026/2027</h2>

              <div className="mt-4">
                <p className="font-bold">Periode Pendaftaran:</p>

                <div className="mt-3 space-y-4">
                  <div>
                    <p className="font-bold">Gelombang 1</p>
                    <p>2 Februari - 31 Maret 2026</p>
                  </div>

                  <div>
                    <p className="font-bold">Gelombang 2</p>
                    <p>1 April - 31 Mei 2026</p>
                  </div>

                  <div>
                    <p className="font-bold">Gelombang 3</p>
                    <p>1 Juni - Kuota Terpenuhi</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-64 lg:w-72 w-full mb-4">
                <img
                  src={pamphletImage}
                  alt="Pamflet Pendaftaran"
                  onError={handleImageError}
                  className="rounded-lg shadow-md w-full object-cover"
                />
              </div>
          </div>

          <div className="bg-white p-4 rounded shadow-sm">
            <h2 className="text-2xl font-semibold text-blue-900">Persyaratan</h2>
            <ul className="list-disc list-inside space-y-2 mt-3">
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
            <div className="mt-6 text-center">
              <Link
                to="/pendaftaran/form"
                className="inline-block text-2xl font-extrabold text-white bg-green-600 hover:bg-green-700 px-6 py-2 rounded-full"
              >
                DAFTAR SEKARANG
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 shadow-inner">
        <h2 className="text-2xl font-semibold text-blue-900 mb-4">Informasi Lebih Lanjut</h2>
        {isLoading ? (
          <p>Memuat data kontak sekolah...</p>
        ) : isError ? (
          // @ts-ignore - error may be unknown shape
          <p className="text-red-600">Error memuat data sekolah: {error?.message || "Terjadi kesalahan"}</p>
        ) : school ? (
          <div className="space-y-1">
            <p>
              <strong>Alamat:</strong> {school?.address || "Tidak tersedia"}
            </p>
            <p>
              <strong>Telepon:</strong> {school?.phone || "Tidak tersedia"}
            </p>
            <p>
              <strong>Email:</strong> {school?.email || "Tidak tersedia"}
            </p>
            <div className="flex space-x-4 mt-2">
              {school?.instagram && (
                <a
                  href={school.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:text-pink-700 font-medium"
                >
                  Instagram
                </a>
              )}
              {school?.youtube && (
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

import { useQuery } from "@tanstack/react-query";
import { getSchoolProfile } from "../hooks/useQueries";
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

const ProfilSekolahPage = () => {
  const { data: school } = useQuery({
    queryKey: ["schoolProfile"],
    queryFn: getSchoolProfile,
  });

  

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-10">
        Profil Sekolah
      </h1>

      {school ? (
        <div className="space-y-6 text-lg leading-relaxed">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-6">
            <div className="flex-1">
              <p>
                <strong>Nama Sekolah:</strong> {school.name}
              </p>
              <p>
                <strong>NPSN:</strong> {school.npsn}
              </p>
              <p className="flex items-start mt-2">
                <MapPinIcon className="h-5 w-5 text-yellow-400 mr-2" />
                <span>{school.address}</span>
              </p>
              <p className="flex items-center mt-1">
                <PhoneIcon className="h-5 w-5 text-yellow-400 mr-2" />
                {school.phone}
              </p>
              <p className="flex items-center mt-1">
                <EnvelopeIcon className="h-5 w-5 text-yellow-400 mr-2" />
                {school.email}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t pt-6">
            <h2 className="text-2xl font-semibold text-blue-900 mb-3">Media Sosial</h2>
            <div className="flex space-x-4">
              {school.instagram && (
                <a
                  href={school.instagram}
                  className="text-blue-600 hover:text-blue-800 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              )}
              {school.youtube && (
                <a
                  href={school.youtube}
                  className="text-red-600 hover:text-red-800 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube
                </a>
              )}
              {school.facebook && (
                <a
                  href={school.facebook}
                  className="text-blue-700 hover:text-blue-900 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              )}
            </div>
          </div>

          {/* Program Sekolah dipindahkan ke halaman terpisah */}
        </div>
      ) : (
        <p className="text-center text-gray-500">Memuat profil sekolah...</p>
      )}
    </div>
  );
};

export default ProfilSekolahPage;
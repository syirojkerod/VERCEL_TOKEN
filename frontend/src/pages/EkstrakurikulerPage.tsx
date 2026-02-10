import { useQuery } from "@tanstack/react-query";
import { getAllExtracurriculars } from "../hooks/useQueries";

const EkstrakurikulerPage = () => {
  const { data: extracurriculars } = useQuery({
    queryKey: ["extracurriculars"],
    queryFn: getAllExtracurriculars,
  });

  const defaultExtracurriculars = [
    {
      id: "2",
      name: "Futsal",
      description: "Ekstrakurikuler futsal membimbing siswa dalam bidang olahraga futsal dengan pelatih profesional.",
      photo: "/generated/Futsal.jpeg",
    },
  ];

  const dataToDisplay =
    extracurriculars && extracurriculars.length > 0
      ? extracurriculars
      : defaultExtracurriculars;

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
        Kegiatan Ekstrakurikuler
      </h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {dataToDisplay.map((item: any) => (
          <div
            key={item.id}
            className="bg-white shadow-md hover:shadow-xl rounded-lg overflow-hidden transition"
          >
            <img
              src={typeof item.photo === "string" ? item.photo : item.photo.url}
              alt={item.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                {item.name}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EkstrakurikulerPage;
import React from "react";

const StrukturOrganisasiPage = () => {
  const staffData = [
    {
      id: "1",
      name: "AGUS KURNIAWAN, S.Pd",
      position: "Kepala Sekolah",
      category: "kepala",
    },
    {
      id: "2",
      name: "HADI APRIYADI, S.Pd",
      position: "Guru Bhs. Indo",
      category: "guru",
    },
    {
      id: "3",
      name: "EMI WIDAYANTI, S.Pd., M.S.I.",
      position: "Guru Bhs. Inggris",
      category: "guru",
    },
    {
      id: "4",
      name: "AKHMAD NASRUDIN, S.Pd. I",
      position: "Guru PAI",
      category: "guru",
    },
    {
      id: "5",
      name: "POPY PUSPITA DEWI RIYANA SARI, S.Psi",
      position: "Guru BK",
      category: "guru",
    },
    {
      id: "6",
      name: "SRI WINARTI, S.Pd",
      position: "Guru Bhs. Jawa",
      category: "guru",
    },
    {
      id: "7",
      name: "MAZRONGATUL MA'SUMAH, S.Pd",
      position: "Guru MTK",
      category: "guru",
    },
    {
      id: "8",
      name: "RIZKI INDRI YANTI, S.Pd.",
      position: "Guru IPA",
      category: "guru",
    },
    {
      id: "9",
      name: "ATIKA PURWANINGSIH, S.H",
      position: "Guru PKn",
      category: "guru",
    },
    {
      id: "10",
      name: "HARYANTO, S.Pd",
      position: "Guru IPS",
      category: "guru",
    },
    {
      id: "11",
      name: "MISBAHUS SURUR",
      position: "Guru SBK",
      category: "guru",
    },
    {
      id: "12",
      name: "SITI KHOEROTUN NISA",
      position: "Guru Informatika",
      category: "guru",
    },
    {
      id: "13",
      name: "MUHYIDIN",
      position: "Guru PJOK",
      category: "guru",
    },
  ];

  const kepalaSekolah = staffData.find((staff) => staff.category === "kepala");
  const guruList = staffData.filter((staff) => staff.category === "guru");

  

  // Build structural layout: waka, sekretaris, bendahara and remaining staff columns
  // prefer explicit person as WAKIL KEPALA if present, else fallback to position match
  const waka =
    staffData.find((s) => s.name && s.name.toUpperCase().includes("AKHMAD NASRUDIN")) ||
    staffData.find((s) => /waka|wakil/i.test(s.position || ""));
  // prefer explicit operator name if present, otherwise detect by position
  const operator =
    staffData.find((s) => s.name && s.name.toUpperCase().includes("RIKY HARYANI RAMADHANTI")) ||
    staffData.find((s) => /operator/i.test(s.position || ""));
  const operatorName = operator?.name ?? "RIKY HARYANI RAMADHANTI";
  // Updated fallback to include academic title
  // Display will show `operator?.name` if present, otherwise this fallback
  // to match requested change to 'RIKY HARYANI RAMADHANTI S.Kom'.
  const operatorDisplayName = operator?.name ?? "RIKY HARYANI RAMADHANTI S.Kom";
  const operatorPosition = operator?.position ?? "Operator";

  // prefer explicit bendahara name if present, otherwise detect by position
  const bendahara =
    staffData.find((s) => s.name && s.name.toUpperCase().includes("BERLIANA UTAMI")) ||
    staffData.find((s) => /bendahara/i.test(s.position || ""));
  const bendaharaName = bendahara?.name ?? "BERLIANA UTAMI S.E";
  const bendaharaPosition = bendahara?.position ?? "Bendahara";

  const excludedIds = new Set([kepalaSekolah?.id, waka?.id, operator?.id, bendahara?.id]);
  const otherStaff = guruList.filter((s) => !excludedIds.has(s.id));
  // backward-compatible empty cols to avoid runtime errors from hot-reloaded bundles
  const cols: Array<any> = [];
  // Arrange remaining staff according to user's requested order: 6 in first row, 5 in second row
  const desiredOrder = [
    "ATIKA PURWANINGSIH, S.H",
    "MISBAHUS SURUR",
    "SRI WINARTI, S.Pd",
    "EMI WIDAYANTI, S.Pd., M.S.I.",
    "MUHYIDIN",
    "HADI APRIYADI, S.Pd",
    "POPY PUSPITA DEWI RIYANA SARI, S.Psi",
    "HARYANTO, S.Pd",
    "RIZKI INDRI YANTI, S.Pd.",
    "MAZRONGATUL MA'SUMAH, S.Pd",
    "SITI KHOEROTUN NISA",
  ];

  const orderedStaff = desiredOrder
    .map((n) => otherStaff.find((s) => s.name === n))
    .filter(Boolean) as typeof otherStaff;

  const firstRow = orderedStaff.slice(0, 6);
  const secondRow = orderedStaff.slice(6, 11);

  return (
    <div className="min-h-screen bg-white py-6 px-4 select-text">
      <div className="max-w-7xl mx-auto select-text">
        <div className="text-center mb-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-green-900">Struktur Organisasi</h1>
          <p className="text-sm text-gray-600 mt-3">SMP Muhammadiyah 1 Kebumen</p>
        </div>

        {/* Kepala Sekolah */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="bg-white border-2 border-green-700 px-8 py-3 rounded shadow-sm text-center min-w-[260px] sm:min-w-[420px]">
              <div className="bg-green-200 text-green-900 font-bold py-1 px-2 -mt-6 inline-block rounded text-sm">KEPALA SEKOLAH</div>
              <div className="mt-2 font-bold text-md sm:text-lg text-gray-800">{kepalaSekolah?.name}</div>
              {/* position removed as requested */}
            </div>

            <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2">
              <div className="w-px h-6 bg-gray-400 mx-auto" />
            </div>
          </div>
        </div>

        {/* Waka (center) */}
        <div className="flex justify-center mt-6">
          <div className="relative">
            <div className="bg-white border-2 border-green-700 px-6 py-2 rounded shadow-sm text-center min-w-[220px]">
              <div className="bg-green-200 text-green-900 font-bold py-1 px-2 -mt-6 inline-block rounded text-sm">WAKIL KEPALA</div>
              <div className="mt-2 font-semibold text-sm text-gray-800">{waka?.name || '-'}</div>
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2">
              <div className="w-px h-6 bg-gray-400 mx-auto" />
            </div>
          </div>
        </div>

        {/* Sekretaris & Bendahara */}
        <div className="flex justify-center gap-8 mt-6">
          <div className="relative">
                  <div className="bg-white border-2 border-green-700 rounded shadow-sm text-center min-w-[300px] w-auto py-2">
                    <div className="bg-green-200 text-green-900 font-bold py-1 px-2 -mt-6 inline-block rounded text-sm">OPERATOR</div>
                      <div className="mt-2 text-sm text-gray-800 whitespace-nowrap">{operatorDisplayName}</div>
                </div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2">
              <div className="w-px h-6 bg-gray-400 mx-auto" />
            </div>
          </div>

          <div className="relative">
            <div className="bg-white border-2 border-green-700 rounded shadow-sm text-center min-w-[300px] w-auto py-2">
              <div className="bg-green-200 text-green-900 font-bold py-1 px-2 -mt-6 inline-block rounded text-sm">BENDAHARA</div>
              <div className="mt-2 text-sm text-gray-800 whitespace-nowrap">{bendaharaName}</div>
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2">
              <div className="w-px h-6 bg-gray-400 mx-auto" />
            </div>
          </div>
        </div>

        {/* Horizontal connector */}
        <div className="mt-6">
          <div className="w-full border-t border-gray-300" />

          {/* Two rows per user's request: first row 6, second row 5 */}
          <div className="mt-6">
            <div className="flex flex-wrap justify-center gap-4">
              {firstRow.map((s) => (
                <div key={s.id} className="bg-white border border-green-200 rounded p-3 text-center shadow-sm w-44 sm:w-56">
                  <div className="font-semibold text-sm text-gray-800">{s.name}</div>
                  <div className="text-xs text-gray-500">{s.position}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {secondRow.map((s) => (
                <div key={s.id} className="bg-white border border-green-200 rounded p-3 text-center shadow-sm w-44 sm:w-56">
                  <div className="font-semibold text-sm text-gray-800">{s.name}</div>
                  <div className="text-xs text-gray-500">{s.position}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrukturOrganisasiPage;
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  

  const navItems = [
    { name: "Beranda", path: "/" },
        {
          name: "Profil Sekolah",
          dropdown: [
            { name: "Profil Sekolah", path: "/profil-sekolah" },
            { name: "Sejarah", path: "/profil-sekolah/sejarah" },
            { name: "Visi & Misi", path: "/profil-sekolah/visi-misi" },
            { name: "Tujuan Sekolah", path: "/profil-sekolah/tujuan-sekolah" },
            { name: "Struktur Organisasi", path: "/profil-sekolah/struktur-organisasi" },
            { name: "Program Sekolah", path: "/program-sekolah" },
            { name: "Fasilitas Sekolah", path: "/fasilitas" },
          ],
        },
    { name: "Prestasi", path: "/prestasi" },
    { name: "Ekstrakurikuler", path: "/ekstrakurikuler" },
    { name: "Informasi Pendaftaran", path: "/pendaftaran" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-blue-900 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="flex items-center space-x-2 text-lg font-bold">
          <img src="/generated/Logo smpmutu.jpg" alt="Logo SMP MUTU" className="h-8 w-8 rounded-full" />
          <span>SMP MUTU</span>
        </Link>

        <nav className="hidden md:flex ml-auto items-center gap-6">
          {navItems.map((item) =>
            item.dropdown ? (
                <div className="relative group" key={item.name}>
                <button className="hover:text-yellow-300 font-medium py-2 px-2 focus:outline-none" aria-haspopup="true" aria-expanded="false">
                  {item.name}
                </button>

                <div className="absolute right-0 hidden group-hover:block peer-hover:block md:group-hover:block md:peer-hover:block bg-white text-black shadow-lg rounded-lg mt-2 z-50 min-w-[220px]">
                  <div className="p-4 grid grid-cols-1 gap-2">
                    {item.dropdown.map((drop) => (
                      <Link
                        key={drop.name}
                        to={drop.path}
                        className="block px-3 py-2 rounded hover:bg-blue-50 whitespace-nowrap text-sm"
                      >
                        {drop.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }: { isActive: boolean }) =>
                  `hover:text-yellow-300 ${isActive ? "text-yellow-300" : "text-white"} font-medium py-2 px-2`
                }
              >
                {item.name}
              </NavLink>
            )
          )}
        </nav>

        

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
        >
          {menuOpen ? (
            <XMarkIcon className="h-6 w-6 text-yellow-300" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-yellow-300" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="md:hidden bg-blue-800 text-white w-full">
          <div className="px-4 py-3">
            {navItems.map((item) => (
              <div key={item.name} className="border-t border-blue-700 py-2">
                {item.dropdown ? (
                  <>
                    <div className="font-semibold px-2">{item.name}</div>
                    <div className="mt-1 pl-4">
                      {item.dropdown.map((drop) => (
                        <Link
                          key={drop.name}
                          to={drop.path}
                          onClick={() => setMenuOpen(false)}
                          className="block px-2 py-2 rounded hover:bg-blue-700"
                        >
                          {drop.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="block px-2 py-2 rounded hover:bg-blue-700"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
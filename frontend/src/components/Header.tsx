import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bars3Icon, XMarkIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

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
    { name: "Pendaftaran", path: "/pendaftaran" },
  ];

  return (
    <header className="bg-blue-900 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="flex items-center space-x-2 text-lg font-bold">
          <img src="/generated/Logo smpmutu.jpg" alt="Logo SMP MUTU" className="h-8 w-8 rounded-full" />
          <span>SMP MUTU</span>
        </Link>

        <nav className="hidden md:flex space-x-4">
          {navItems.map((item) =>
            item.dropdown ? (
              <div className="relative group" key={item.name}>
                <button className="hover:text-yellow-300">{item.name}</button>
                <div className="absolute hidden group-hover:block bg-white text-black shadow-md rounded-md mt-2 z-50 min-w-max">
                  {item.dropdown.map((drop) => (
                    <Link
                      key={drop.name}
                      to={drop.path}
                      className="block px-4 py-2 hover:bg-blue-100 whitespace-nowrap"
                    >
                      {drop.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }: { isActive: boolean }) =>
                  `hover:text-yellow-300 ${isActive ? "text-yellow-300" : ""}`
                }
              >
                {item.name}
              </NavLink>
            )
          )}
        </nav>

        <button
          onClick={() => navigate("/admin")}
          className="hidden md:flex items-center space-x-1 text-yellow-300 hover:text-white transition"
          aria-label="Admin settings"
        >
          <Cog6ToothIcon className="h-6 w-6" />
          <span className="hidden md:block text-sm">Pengaturan</span>
        </button>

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
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.name} className="border-t border-blue-700">
                <p className="px-4 py-2 font-semibold">{item.name}</p>
                {item.dropdown.map((drop) => (
                  <Link
                    key={drop.name}
                    to={drop.path}
                    onClick={() => setMenuOpen(false)}
                    className="block px-6 py-2 hover:bg-blue-700"
                  >
                    {drop.name}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 border-t border-blue-700 hover:bg-blue-700"
              >
                {item.name}
              </Link>
            )
          )}
          <div className="border-t border-blue-700">
            <button
              onClick={() => {
                setMenuOpen(false);
                navigate('/admin');
              }}
              className="w-full text-left px-4 py-2 text-yellow-300 hover:bg-blue-700"
            >
              Pengaturan
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
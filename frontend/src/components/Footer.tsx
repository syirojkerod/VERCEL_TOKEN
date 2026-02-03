import { Link } from "react-router-dom";
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-auto">
      <div className="container mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-3">SMP Muhammadiyah 1 Kebumen</h3>
          <p className="flex items-start space-x-2 mb-2">
            <MapPinIcon className="h-5 w-5 text-yellow-400" />
            <span>Jalan Kapten Pierre Tendean No. 48, Kebumen, Jawa Tengah</span>
          </p>
          <p className="flex items-center space-x-2 mb-2">
            <PhoneIcon className="h-5 w-5 text-yellow-400" />
            <span>(0287) 381052</span>
          </p>
          <p className="flex items-center space-x-2">
            <EnvelopeIcon className="h-5 w-5 text-yellow-400" />
            <span>info_smpmu1kbm@ymail.com</span>
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-400">Beranda</Link></li>
            <li><Link to="/profil-sekolah" className="hover:text-yellow-400">Profil Sekolah</Link></li>
            <li><Link to="/prestasi" className="hover:text-yellow-400">Prestasi</Link></li>
            <li><Link to="/ekstrakurikuler" className="hover:text-yellow-400">Ekstrakurikuler</Link></li>
            <li><Link to="/pendaftaran" className="hover:text-yellow-400">Pendaftaran</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Ikuti Kami</h3>
          <div className="flex space-x-4">
            <a
              href="https://www.instagram.com/smpmuh1kebumen/?hl=id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 hover:text-white transition"
            >
              Instagram
            </a>
            <a
              href="https://www.youtube.com/channel/UC0JlvMJ8abWT45R0Aipb1KA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-400 hover:text-white transition"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="bg-blue-800 py-3 text-center text-sm text-gray-300">
        © 2026 SMP Muhammadiyah 1 Kebumen | Website Resmi Sementara Sekolah. CP <a href="https://www.instagram.com/kerrodz?igsh=MXNkNnhnanlhMTlvNA==" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-white">INSTAGRAM</a>
      </div>
    </footer>
  );
};

export default Footer;
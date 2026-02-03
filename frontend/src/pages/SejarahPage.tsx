const SejarahPage = () => {

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800 leading-relaxed">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">
        Sejarah SMP Muhammadiyah 1 Kebumen
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 md:p-10">
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">Pendahuluan</h2>
            <div className="flex flex-col md:flex-row items-center mb-4">
              <img
                src="/generated/Gedung.jpg"
                alt="Gedung SMP Muhammadiyah 1 Kebumen"
                className="w-full md:w-1/2 h-64 object-cover rounded-lg mb-4 md:mb-0 md:mr-6"
              />
              <p className="text-lg text-justify">
                SMP Muhammadiyah 1 Kebumen adalah Sekolah Menengah Pertama swasta di bawah naungan Muhammadiyah.
                Berlokasi di Jalan Kapten Pierre Tendean No. 48, Kebumen, Jawa Tengah, sekolah ini berdiri pada tanggal 30 September 1954.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">Sejarah Berdiri</h2>
            <p className="text-lg">
              Sebagai sekolah swasta tertua di Kebumen, SMP Muhammadiyah 1 Kebumen memiliki sejarah panjang dalam dunia pendidikan berbasis Islam.
              Sekolah ini didirikan dengan komitmen untuk membentuk generasi unggul, berakhlak mulia, dan berprestasi.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">Fasilitas dan Pengembangan</h2>
            <p className="text-lg">
              Sekolah ini terus berkembang dengan berbagai fasilitas modern, termasuk ruang kelas ber-AC, laboratorium IPA dan komputer, serta sarana olahraga yang memadai.
              Didukung oleh tenaga pengajar profesional, sekolah ini menjadi pilihan utama bagi orang tua yang ingin memberikan pendidikan berkualitas berlandaskan nilai keislaman.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SejarahPage;
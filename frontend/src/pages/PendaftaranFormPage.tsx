import React, { useState } from "react";

const PendaftaranFormPage: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: submit to backend or show modal
    alert("Form submitted (placeholder): " + JSON.stringify(form));
  };

  return (
    <div className="container mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-8">Form Pendaftaran</h1>

      <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Telepon</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>

        <div className="text-right">
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Kirim</button>
        </div>
      </form>
    </div>
  );
};

export default PendaftaranFormPage;

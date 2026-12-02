import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const TambahSiswa = () => {
  const [nama, setNama] = useState('');
  const [alamatsiswa, setAlamatsiswa] = useState('');
  const [tgllahirsiswa, setTgllahirsiswa] = useState('');
  const [jurusansiswa, setJurusansiswa] = useState('');
  const navigate = useNavigate();

  const simpanSiswa = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:8000/api/siswa', {
      nama: nama,
      alamatsiswa: alamatsiswa,
      tgllahirsiswa: tgllahirsiswa,
      jurusansiswa: jurusansiswa
    })
    navigate('/')
  };

return (
    <div className="max-w-lg mx-auto mt-8 px-4">
  <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
    <h2 className="text-xl font-bold text-gray-800 mb-5">
      Form Data Siswa
    </h2>

    <form onSubmit={simpanSiswa} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nama:
        </label>
        <input
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Masukkan nama siswa"
          className="w-full px-3.5 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alamat:
        </label>
        <input
          type="text"
          value={alamatsiswa}
          onChange={(e) => setAlamatsiswa(e.target.value)}
          placeholder="Masukkan alamat siswa"
          className="w-full px-3.5 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tanggal Lahir:
        </label>
        <input
          type="date"
          value={tgllahirsiswa}
          onChange={(e) => setTgllahirsiswa(e.target.value)}
          className="w-full px-3.5 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Jurusan:
        </label>
        <input
          type="text"
          value={jurusansiswa}
          onChange={(e) => setJurusansiswa(e.target.value)}
          placeholder="Masukkan jurusan siswa"
          className="w-full px-3.5 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>

      <div className="pt-2 flex justify-end gap-2">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          Simpan
        </button>
      </div>
    </form>
  </div>
</div>
  )
};

export default TambahSiswa;

import React from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import useSWR, { useSWRConfig } from 'swr'


const fetcher = async () => {
  const response = await axios.get('http://localhost:8000/api/siswa', {
    headers: { Accept: 'application/json' }
  })
  return response.data
}

const DaftarSiswa = () => {
  const {mutate} = useSWRConfig()
  const { data, error } = useSWR('http://localhost:8000/api/siswa', fetcher)

 const deleteSiswa=async(kode_siswa)=>{
  if (window.confirm("apakah anda yakin mau menghapus siswa ini dari"))
    await axios.delete(`http://localhost:8000/api/siswa/${kode_siswa}`)
  mutate('http://localhost:8000/api/siswa')
 }

 if (error) {
    return (
      <div className="p-6 text-center text-red-600 font-semibold">
        Gagal memuat data!!
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading.....
      </div>
    );
  }
    return (
      <div className="max-w-5xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Daftar Siswa</h1>
        <Link
          to="/tambah"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
        >
          Tambah Siswa
        </Link>
      </div>

      <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs font-semibold">
            <tr>
              <th className="px-4 py-3">No</th>
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">alamatsiswa</th>
              <th className="px-4 py-3">tgllahirsiswa</th>
              <th className="px-4 py-3">jurusansiswa</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {data &&
              data.map((siswa) => (
                <tr key={siswa.kode_siswa} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {siswa.kode_siswa}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {siswa.nama}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{siswa.alamatsiswa}</td>
                  <td className="px-4 py-3 text-gray-700">{siswa.tgllahirsiswa}</td>
                  <td className="px-4 py-3 text-gray-700">{siswa.jurusansiswa}</td>
                  <td className="px-4 py-3 text-center space-x-2">
                    <Link
                      to={`/ubah/${siswa.kode_siswa}`}
                      className="inline-block px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded hover:bg-amber-600 transition"
                    >
                      Update
                    </Link>
                    <button
                    onClick={()=>{deleteSiswa(siswa.kode_siswa)}}
                      type="button"
                      className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded hover:bg-red-700 transition cursor-pointer"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DaftarSiswa
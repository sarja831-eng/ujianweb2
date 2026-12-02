import {BrowserRouter, Routes, Route} from 'react-router-dom'
import DaftarSiswa from './componen/daftarsiswa.jsx';
import TambahSiswa from './componen/tambahsiswa.jsx';
import UpdateSiswa from './componen/updatesiswa.jsx';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<DaftarSiswa/>}/>
          <Route path='/tambah' element={<TambahSiswa/>}/>
          <Route path='/ubah/:kode_siswa' element={<UpdateSiswa/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
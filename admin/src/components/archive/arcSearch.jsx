import React, { useState, useEffect } from 'react';
import axios from '../../utils/axiosInstance';
import { ui } from '../../styles/ui';

const ArchiveSearch = ({ onSearch, filter: propFilter }) => {
  const [filter, setFilter] = useState({
    jenis: '',
    id_cabang: '',
    dari: '',
    sampai: '',
    date_range: ''
  });

  const [cabangList, setCabangList] = useState([]);
  const [jenisList, setJenisList] = useState([]);

  function getTodayLocal() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  useEffect(() => {
    axios.get('http://localhost:5000/api/cabang')
      .then(res => setCabangList(res.data))
      .catch(err => console.error('Gagal ambil cabang:', err));
  }, []);

  // Dapatkan semua jenis laporan dari data unik
  useEffect(() => {
    axios.get('http://localhost:5000/api/laporan/jenis-laporan')
      .then(res => setJenisList(res.data))
      .catch(err => console.error('Gagal ambil jenis laporan:', err));
  }, []);

  useEffect(() => {
    if (propFilter) {
      setFilter({
        jenis: propFilter.jenis || '',
        id_cabang: propFilter.id_cabang || '',
        dari: propFilter.dari || '',
        sampai: propFilter.sampai || '',
        date_range: ''
      });
    }
  }, [propFilter]);

  const handleChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const now = new Date();
    let dariDate = null;
    let sampaiDate = now;

    if (filter.date_range === 'today') {
      dariDate = now;
    } else if (filter.date_range === '7days') {
      const semingguLalu = new Date();
      semingguLalu.setDate(now.getDate() - 7);
      dariDate = semingguLalu;
    }

    const finalFilter = {
      ...filter,
      dari: dariDate ? getTodayLocal.call(dariDate) : '',
      sampai: getTodayLocal.call(sampaiDate),
    };

    onSearch(finalFilter);
  };

  const handleReset = () => {
    setFilter({
      jenis: '',
      id_cabang: '',
      dari: '',
      sampai: '',
      date_range: ''
    });
    onSearch({});
  };

  const selectClass = ui.input;

  return (
    <div className={ui.card}>
      <form className="grid grid-cols-1 items-end gap-4 p-5 md:grid-cols-[1fr_1fr_1fr_auto]" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="jenis" className={ui.label}>Jenis Laporan</label>
          <select id="jenis" name="jenis" value={filter.jenis} onChange={handleChange} className={selectClass}>
            <option value="">Semua Jenis</option>
            {jenisList.map((jenis, index) => (
              <option key={index} value={jenis}>{jenis}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="id_cabang" className={ui.label}>Cabang</label>
          <select id="id_cabang" name="id_cabang" value={filter.id_cabang} onChange={handleChange} className={selectClass}>
            <option value="">Semua Cabang</option>
            {cabangList.map((cabang) => (
              <option key={cabang.id_cabang} value={cabang.id_cabang}>
                {cabang.nama_cabang}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date_range" className={ui.label}>Rentang</label>
          <select
            id="date_range"
            name="date_range"
            value={filter.date_range}
            onChange={handleChange}
            className={selectClass}
          >
            <option value="">Pilih Rentang</option>
            <option value="today">Hari ini</option>
            <option value="7days">7 Hari Kebelakang</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button type="submit" className={ui.btnPrimary}>Cari</button>
          <button type="button" className={ui.btnSecondary} onClick={handleReset}>Reset</button>
        </div>
      </form>

      <div className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-xs text-slate-500">
        <p>Pilih rentang "Hari ini" untuk laporan terbaru atau "7 Hari Kebelakang" untuk laporan minggu ini.</p>
      </div>
    </div>
  );
};

export default ArchiveSearch;

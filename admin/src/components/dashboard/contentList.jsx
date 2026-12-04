import React from 'react';
import Post from './post';

const ContentList = ({ filteredLaporan, selectedCabang, handleDeleteLaporan }) => (
  <>
    <div className="mb-4 text-sm font-semibold text-slate-700">
      {selectedCabang ? ` ${selectedCabang}` : ''}
    </div>
    {filteredLaporan.length === 0 ? (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        {selectedCabang
          ? `Belum ada laporan dari cabang ${selectedCabang}`
          : 'Belum ada laporan hari ini.'}
      </p>
    ) : (
      <div className="grid gap-4 xl:grid-cols-2">
        {filteredLaporan.map((laporan) => (
          <Post
            key={laporan.id_laporan}
            nama_user={laporan.nama_user}
            nip={laporan.nip}
            nama_cabang={laporan.nama_cabang}
            deskripsi={laporan.deskripsi_laporan}
            jenis={laporan.jenis_laporan}
            judul={laporan.judul_laporan}
            cuaca={laporan.kondisi_cuaca}
            hari={laporan.hari_laporan}
            waktu={laporan.waktu_laporan}
            tanggal={laporan.tanggal_laporan}
            foto_list={laporan.foto_list}
            onDelete={() => handleDeleteLaporan(laporan.id_laporan)}
          />
        ))}
      </div>
    )}
  </>
);

export default ContentList;

import React, { useState } from 'react';
import DetailModal from './DetailModal';
import { ui, jenisColor, cuacaColor } from '../../styles/ui';

const neutralBadge = 'bg-slate-100 text-slate-600';

const ArchiveTable = ({ laporan, onDelete }) => {
  const [selectedLaporan, setSelectedLaporan] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Pagination state
  const [page, setPage] = useState(1);
  const pageSize = 10; // jumlah data per halaman
  const totalPages = Math.ceil(laporan.length / pageSize);
  const paginatedData = laporan.slice((page - 1) * pageSize, page * pageSize);

  // Reset ke halaman 1 jika data berubah
  React.useEffect(() => { setPage(1); }, [laporan]);

  const formatTanggal = (isoDate) => {
    const d = new Date(isoDate);
    return d.toLocaleDateString('id-ID');
  };

  const formatJam = (jamString) => {
    if (!jamString) return '-';
    const [hour, minute] = jamString.split(':');
    return `${hour}:${minute} WIB`;
  };

  const handleDetailClick = (laporan) => {
    setSelectedLaporan(laporan);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedLaporan(null);
  };

  const pageBtn = (active) =>
    `min-w-9 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
      active
        ? 'border-slate-900 bg-slate-900 text-white'
        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
    }`;

  const navBtn = (disabled) =>
    `inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition ${
      disabled ? 'cursor-not-allowed opacity-40' : 'hover:bg-slate-50'
    }`;

  return (
    <div className={ui.card}>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className={ui.th}>ID</th>
              <th className={ui.th}>NIP</th>
              <th className={ui.th}>Nama</th>
              <th className={ui.th}>Jenis Laporan</th>
              <th className={ui.th}>Judul</th>
              <th className={ui.th}>Cabang</th>
              <th className={ui.th}>Tanggal</th>
              <th className={ui.th}>Waktu</th>
              <th className={ui.th}>Cuaca</th>
              <th className={ui.th}>Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <tr key={item.id_laporan} className="hover:bg-slate-50">
                  <td className={ui.td}>{item.id_laporan}</td>
                  <td className={ui.td}>{item.nip}</td>
                  <td className={`${ui.td} font-medium text-slate-900`}>{item.nama_user}</td>
                  <td className={ui.td}>
                    <span className={`${ui.badge} ${jenisColor[item.jenis_laporan?.toLowerCase()] || neutralBadge}`}>
                      {item.jenis_laporan}
                    </span>
                  </td>
                  <td className={`${ui.td} max-w-xs truncate`}>{item.judul_laporan}</td>
                  <td className={ui.td}>{item.nama_cabang}</td>
                  <td className={ui.td}>{formatTanggal(item.tanggal_laporan)}</td>
                  <td className={ui.td}>{formatJam(item.waktu_laporan)}</td>
                  <td className={ui.td}>
                    <span className={`${ui.badge} ${cuacaColor[item.kondisi_cuaca?.toLowerCase()] || neutralBadge}`}>
                      {item.kondisi_cuaca}
                    </span>
                  </td>
                  <td className={ui.td}>
                    <button
                      className={ui.btnGhost}
                      onClick={() => handleDetailClick(item)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/>
                      </svg>
                      Detail
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="px-4 py-10 text-center text-sm text-slate-500">
                  Tidak ada data laporan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3">
          <p className="text-xs text-slate-500">Showing page {page} of {totalPages}</p>

          <div className="flex items-center gap-1">
            {/* Previous Button */}
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className={navBtn(page === 1)}
            >
              <span>‹</span>
              <span>Previous</span>
            </button>

            {/* Page Numbers */}
            {(() => {
              const pages = [];
              const maxVisible = 5;
              let start = Math.max(1, page - Math.floor(maxVisible / 2));
              let end = Math.min(totalPages, start + maxVisible - 1);

              if (end - start + 1 < maxVisible) {
                start = Math.max(1, end - maxVisible + 1);
              }

              // First page and ellipsis
              if (start > 1) {
                pages.push(
                  <button key={1} onClick={() => setPage(1)} className={pageBtn(false)}>
                    1
                  </button>
                );
                if (start > 2) {
                  pages.push(
                    <span key="ellipsis1" className="px-2 text-slate-400">...</span>
                  );
                }
              }

              // Visible pages
              for (let i = start; i <= end; i++) {
                pages.push(
                  <button key={i} onClick={() => setPage(i)} className={pageBtn(page === i)}>
                    {i}
                  </button>
                );
              }

              // Last page and ellipsis
              if (end < totalPages) {
                if (end < totalPages - 1) {
                  pages.push(
                    <span key="ellipsis2" className="px-2 text-slate-400">...</span>
                  );
                }
                pages.push(
                  <button key={totalPages} onClick={() => setPage(totalPages)} className={pageBtn(false)}>
                    {totalPages}
                  </button>
                );
              }

              return pages;
            })()}

            {/* Next Button */}
            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              className={navBtn(page === totalPages)}
            >
              <span>Next</span>
              <span>›</span>
            </button>
          </div>
        </div>
      )}

      {selectedLaporan && (
        <DetailModal
          isOpen={isDetailOpen}
          laporan={selectedLaporan}
          onClose={handleCloseDetail}
          onDelete={(id) => {
            onDelete(id);
            handleCloseDetail();
          }}
        />
      )}
    </div>
  );
};

export default ArchiveTable;

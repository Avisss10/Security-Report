// Kelas Tailwind bersama untuk admin panel. Satu tempat untuk tampilan yang berulang.
export const ui = {
  pageTitle: 'text-2xl font-semibold tracking-tight text-slate-900',
  pageHeader: 'flex flex-wrap items-center justify-between gap-4',
  card: 'overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm',
  th: 'px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500',
  td: 'px-4 py-3 text-sm text-slate-700',
  btnPrimary:
    'inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50',
  btnSecondary:
    'inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50',
  btnDanger:
    'inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700',
  btnGhostDanger:
    'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50',
  btnGhost:
    'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900',
  input:
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10',
  label: 'mb-1 block text-sm font-medium text-slate-700',
  overlay: 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4',
  modal: 'w-full max-w-md overflow-hidden rounded-xl bg-white shadow-xl',
  modalHeader: 'flex items-center justify-between border-b border-slate-200 px-6 py-4',
  modalTitle: 'text-lg font-semibold text-slate-900',
  modalBody: 'space-y-4 p-6',
  modalFooter: 'flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4',
  closeBtn:
    'rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900',
  badge: 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
  spinner:
    'h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900',
  loadingWrap: 'flex justify-center py-12',
};

// Warna badge per jenis laporan dan cuaca (nilai sama seperti versi CSS lama)
export const jenisColor = {
  keamanan: 'bg-blue-50 text-blue-700',
  kebersihan: 'bg-green-50 text-green-700',
  pemeliharaan: 'bg-orange-50 text-orange-700',
  lainnya: 'bg-purple-50 text-purple-700',
};

export const cuacaColor = {
  cerah: 'bg-yellow-50 text-yellow-700',
  berawan: 'bg-slate-100 text-slate-600',
  hujan: 'bg-sky-50 text-sky-700',
};

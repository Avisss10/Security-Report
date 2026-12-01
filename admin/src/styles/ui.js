// Kelas Tailwind bersama untuk admin panel. Satu tempat untuk tampilan yang berulang.
export const ui = {
  pageTitle: 'text-2xl font-semibold tracking-tight text-slate-900',
  pageHeader: 'flex flex-wrap items-center justify-between gap-4',
  card: 'overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm',
  th: 'px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400',
  td: 'px-5 py-3.5 text-sm text-slate-700',
  btnPrimary:
    'inline-flex items-center gap-2 rounded-xl bg-[#D62027] px-4 py-2 text-sm font-medium text-white shadow-sm shadow-red-600/20 transition hover:bg-[#B01B21] disabled:cursor-not-allowed disabled:opacity-50',
  btnSecondary:
    'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50',
  btnDanger:
    'inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700',
  btnGhostDanger:
    'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50',
  btnGhost:
    'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900',
  input:
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D62027] focus:outline-none focus:ring-2 focus:ring-[#D62027]/20',
  label: 'mb-1.5 block text-sm font-medium text-slate-700',
  overlay: 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4',
  modal: 'w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl',
  modalHeader: 'flex items-center justify-between border-b border-slate-100 px-6 py-4',
  modalTitle: 'text-lg font-semibold text-slate-900',
  modalBody: 'space-y-4 p-6',
  modalFooter: 'flex justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4',
  closeBtn:
    'rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900',
  badge: 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
  spinner:
    'h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#D62027]',
  loadingWrap: 'flex justify-center py-12',
};

// Warna badge per jenis laporan dan cuaca
export const jenisColor = {
  keamanan: 'bg-blue-50 text-blue-700',
  kebersihan: 'bg-green-50 text-green-700',
  pemeliharaan: 'bg-orange-50 text-orange-700',
  lainnya: 'bg-teal-50 text-teal-700',
};

export const cuacaColor = {
  cerah: 'bg-yellow-50 text-yellow-700',
  berawan: 'bg-slate-100 text-slate-600',
  hujan: 'bg-sky-50 text-sky-700',
};

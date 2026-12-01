// Warna tema per kelompok cabang. Nama kelas ditulis lengkap agar Tailwind ikut menyertakannya.
const GROUPS = [
  { names: ['Witel', 'STO Tanjung Priok'], theme: 'merah' },
  { names: ['STO Mangga Besar', 'Pademangan', 'Mangga Dua'], theme: 'hijau' },
  { names: ['STO Cilincing', 'STO Marunda', 'Gudang Marunda'], theme: 'teal' },
  { names: ['STO Sunter', 'STO Kelapa Gading', 'Yanum Kelapa Gading'], theme: 'biru' },
  { names: ['STO Kota', 'STO Muara Karang'], theme: 'hitam' },
];

const THEMES = {
  merah: { solid: 'bg-red-600', hover: 'hover:bg-red-700', text: 'text-red-600', soft: 'bg-red-50', shadow: 'shadow-red-600/25' },
  hijau: { solid: 'bg-green-600', hover: 'hover:bg-green-700', text: 'text-green-600', soft: 'bg-green-50', shadow: 'shadow-green-600/25' },
  teal: { solid: 'bg-teal-600', hover: 'hover:bg-teal-700', text: 'text-teal-600', soft: 'bg-teal-50', shadow: 'shadow-teal-600/25' },
  biru: { solid: 'bg-blue-600', hover: 'hover:bg-blue-700', text: 'text-blue-600', soft: 'bg-blue-50', shadow: 'shadow-blue-600/25' },
  hitam: { solid: 'bg-slate-900', hover: 'hover:bg-slate-700', text: 'text-slate-900', soft: 'bg-slate-100', shadow: 'shadow-slate-900/25' },
  default: { solid: 'bg-indigo-600', hover: 'hover:bg-indigo-700', text: 'text-indigo-600', soft: 'bg-indigo-50', shadow: 'shadow-indigo-600/25' },
};

const normalize = (str) => (str || '').toLowerCase().replace(/\s+/g, ' ').trim();

export const cabangTheme = (namaCabang) => {
  const norm = normalize(namaCabang);
  const found = GROUPS.find(({ names }) => names.some((n) => norm.includes(normalize(n))));
  return THEMES[found ? found.theme : 'default'];
};

// Tema untuk user yang sedang login (nama cabang disimpan saat login)
export const currentTheme = () => cabangTheme(localStorage.getItem('nama_cabang'));

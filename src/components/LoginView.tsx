import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Lock,
  User,
  ArrowRight,
  School,
  Eye,
  EyeOff,
  UserCheck,
  X
} from 'lucide-react';

interface SavedCredential {
  username: string;
  password: string;
  nama?: string;
  lastLoginAt: number;
}

const SAVED_ACCOUNTS_KEY = 'eraporone_saved_accounts';

export const LoginView: React.FC = () => {
  const { login, schoolProfile, userAccounts, guru } = useApp();

  const [savedAccounts, setSavedAccounts] = useState<SavedCredential[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_ACCOUNTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  });

  const [username, setUsername] = useState(() => savedAccounts[0]?.username || '');
  const [password, setPassword] = useState(() => savedAccounts[0]?.password || '');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberAccount, setRememberAccount] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_ACCOUNTS_KEY, JSON.stringify(savedAccounts));
    } catch (e) {}
  }, [savedAccounts]);

  const resolveDisplayName = (input: string): string => {
    const trimmed = input.trim().toLowerCase();
    const acc = userAccounts.find(
      u =>
        u.username.toLowerCase() === trimmed ||
        (u.guruId && guru.find(g => g.id === u.guruId && (g.nip?.toLowerCase() === trimmed || g.email.toLowerCase() === trimmed)))
    );
    if (acc) return acc.nama;
    const g = guru.find(item => item.email.toLowerCase() === trimmed || item.nip?.toLowerCase() === trimmed);
    if (g) return g.nama;
    return input.trim();
  };

  const persistSavedAccount = (userVal: string, passVal: string) => {
    const cleanUser = userVal.trim();
    const displayName = resolveDisplayName(cleanUser);
    setSavedAccounts(prev => {
      const filtered = prev.filter(item => item.username.toLowerCase() !== cleanUser.toLowerCase());
      return [
        {
          username: cleanUser,
          password: passVal,
          nama: displayName,
          lastLoginAt: Date.now()
        },
        ...filtered
      ].slice(0, 8);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const success = login(username, password);
    if (!success) {
      setErrorMsg('Username/Email atau password tidak sesuai. Silakan periksa kembali kredensial Anda.');
      return;
    }

    if (rememberAccount) {
      persistSavedAccount(username, password);
    }
  };

  const handleSelectSaved = (item: SavedCredential) => {
    setUsername(item.username);
    setPassword(item.password);
    setErrorMsg('');
  };

  const handleRemoveSaved = (e: React.MouseEvent, targetUsername: string) => {
    e.stopPropagation();
    setSavedAccounts(prev => prev.filter(item => item.username.toLowerCase() !== targetUsername.toLowerCase()));
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full z-10 space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-1">
            <School className="w-3.5 h-3.5" />
            <span>{schoolProfile.namaSekolah}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            eRapor<span className="text-blue-500">One</span> Kurikulum Merdeka
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Sistem Informasi Pengelolaan & Cetak Rapor Terpadu
          </p>
        </div>

        {/* Form Login Tunggal */}
        <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700/80 shadow-2xl space-y-4">
          <div className="space-y-1 border-b border-slate-700 pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Lock className="w-4 h-4 text-blue-400" />
              Masuk ke Akun Anda
            </h3>
            <p className="text-xs text-slate-400">
              Gunakan Email / Username / NIP dan Password resmi Anda
            </p>
          </div>

          {errorMsg && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs p-3 rounded-xl">
              {errorMsg}
            </div>
          )}

          {savedAccounts.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                Akun Tersimpan di Perangkat Ini:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {savedAccounts.map(item => {
                  const isSelected = username.trim().toLowerCase() === item.username.toLowerCase();
                  return (
                    <div
                      key={item.username}
                      onClick={() => handleSelectSaved(item)}
                      className={`group flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer border transition ${
                        isSelected
                          ? 'bg-blue-600/25 border-blue-500/60 text-blue-200'
                          : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                      title={`Gunakan akun ${item.username}`}
                    >
                      <span className="truncate max-w-[180px]">{item.nama || item.username}</span>
                      <button
                        type="button"
                        onClick={(e) => handleRemoveSaved(e, item.username)}
                        className="p-0.5 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition"
                        title="Hapus dari daftar tersimpan"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Username / NIP / Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  name="username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan email atau username..."
                  className="w-full bg-slate-900/80 border border-slate-700 text-white rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password..."
                  className="w-full bg-slate-900/80 border border-slate-700 text-white rounded-xl pl-9 pr-10 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200 transition cursor-pointer"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                  title={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none pt-0.5">
              <input
                type="checkbox"
                checked={rememberAccount}
                onChange={(e) => setRememberAccount(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-slate-600 bg-slate-900 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
              />
              <span className="text-[11px] text-slate-300">
                Simpan akun & perpanjang sesi otomatis di perangkat ini
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-600/30 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Masuk Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Footer info */}
        <p className="text-center text-[11px] text-slate-500 pt-2">
          eRaporOne {schoolProfile.namaSekolah} • Berbasis Kurikulum Merdeka Terintegrasi
        </p>
      </div>
    </div>
  );
};

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { useRouter } from 'next/router';

export default function Menu() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  const isAuthPage = router.pathname === '/login' || router.pathname === '/register';
  const ADMIN_EMAIL = 'vale.dicristofaro92@gmail.com';

  useEffect(() => {
    // 1. Controlla la sessione iniziale
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    getSession();

    // 2. Ascolta cambiamenti (Login/Logout)
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-700 p-4 shadow-xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="font-extrabold text-2xl text-emerald-400 tracking-tight hover:text-emerald-300 transition-colors">
          Mio<span className="text-white">Blog</span>
        </Link>

        <div className="space-x-8 flex items-center">
          <Link href="/" className="text-slate-100 hover:text-emerald-400 transition font-medium">Home</Link>
          <Link href="/dove-sono" className="text-slate-100 hover:text-emerald-400 transition font-medium">Dove sono</Link>
          <Link href="/chi-sono" className="text-slate-100 hover:text-emerald-400 transition font-medium">Chi sono</Link>

          {user ? (
            <div className="flex items-center gap-4 border-l border-slate-700 pl-6">
              <Link href="/contatti" className="text-slate-100 hover:text-emerald-400 transition font-medium">
                Contattami
              </Link>
              
              {/* Mostra Dashboard solo se l'email coincide */}
              {user?.email === ADMIN_EMAIL && (
                <Link href="/admin-dashboard" className="text-amber-400 hover:text-amber-300 transition font-bold border border-amber-400/30 px-3 py-1 rounded-lg text-sm">
                  Dashboard
                </Link>
              )}

              <span className="text-sm text-slate-400 font-mono">
                <span className="text-emerald-400">{user.email?.split('@')[0]}</span>
              </span>
              
              <button
                onClick={handleLogout}
                className="bg-red-600/90 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-500 transition shadow-lg text-sm"
              >
                Esci
              </button>
            </div>
          ) : (
            /* Se non è loggato e non siamo già in pagina login, mostra tasto Accedi */
            !isAuthPage && (
              <Link href="/login" className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition shadow-md text-sm">
                Accedi
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
}
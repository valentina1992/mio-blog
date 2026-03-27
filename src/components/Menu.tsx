import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { useRouter } from 'next/router';
import styles from '../styles/menu.module.css'; // Importiamo il CSS

export default function Menu() {
  const [user, setUser] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const isAuthPage = router.pathname === '/login' || router.pathname === '/register';
  const ADMIN_EMAIL = 'vale.dicristofaro92@gmail.com';


  useEffect(() => {
    // Controllo sessione iniziale
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    getSession();
    // Ascolta cambiamenti
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsOpen(false);
    router.push('/login');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Mio<span>Blog</span>
        </Link>

        {/* --- NUOVO TASTO HAMBURGER PULITO E ANIMATO --- */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`} // Aggiunge la classe se isOpen è true
          aria-label="Menu"
        >
          <span className={styles.hamburgerInner}></span> {/* Questa è la linea centrale */}
        </button>
        {/* ----------------------------------------------- */}

        {/* MENU DESKTOP */}
        <div className={styles.desktopMenu}>
          <Link href="/" className={styles.link}>Home</Link>
          <Link href="/chi-sono" className={styles.link}>Chi sono</Link>
          <Link href="/dove-sono" className={styles.link}>Dove sono</Link>

          {user ? (
            <div className="flex items-center gap-4">
              {/* --- IL DIVISORIO AGGIUNTO QUI --- */}
              <div className={styles.divider}></div>

              <Link href="/contatti" className={styles.link}>Contattami</Link>

              {/* DASHBOARD ADMIN DESKTOP - ECCOLO QUI */}
              {user.email === ADMIN_EMAIL && (
                <Link href="/admin-dashboard" className={styles.dashboardLink}>
                  Dashboard
                </Link>
              )}

              {/* --- NOME UTENTE (EMAIL) AGGIUNTO QUI --- */}
              <span className={styles.userEmail}>
                Profilo di {user.email?.split('@')[0]}
              </span>

              <button onClick={handleLogout} className={styles.btnEsci}>Esci</button>
            </div>
          ) : (
            !isAuthPage && <Link href="/login" className={styles.btnAccedi}>Accedi</Link>
          )}
        </div>
      </div>

      {/* MENU MOBILE DROPDOWN */}
      {isOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/" onClick={() => setIsOpen(false)} className={styles.link}>Home</Link>
          <Link href="/chi-sono" onClick={() => setIsOpen(false)} className={styles.link}>Chi sono</Link>
          <Link href="/dove-sono" onClick={() => setIsOpen(false)} className={styles.link}>Dove sono</Link>

          {user ? (
            <>
              <Link href="/contatti" onClick={() => setIsOpen(false)} className={styles.link}>Contattami</Link>

              {/* DASHBOARD ADMIN MOBILE - RIPRISTINATO! */}
              {user.email === ADMIN_EMAIL && (
                <Link href="/admin-dashboard" onClick={() => setIsOpen(false)} className={styles.dashboardLink}>
                  Dashboard Admin
                </Link>
              )}

              <button onClick={handleLogout} className={styles.btnEsci}>
                Esci ({user.email?.split('@')[0]})
              </button>
            </>
          ) : (
            !isAuthPage && (
              <Link href="/login" onClick={() => setIsOpen(false)} className={styles.btnAccedi}>
                Accedi
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
}
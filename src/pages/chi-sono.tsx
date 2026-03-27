// src/pages/chi-sono.tsx

import { useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";
import Link from "next/link";
import styles from "../styles/chisono.module.css"; // Importazione esatta e minuscola

export default function ChiSono() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Controlliamo se c'è un utente loggato
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    getUser();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        
        {/* Intestazione */}
        <section className={styles.header}>
          <h1 className={styles.title}>
            Soluzioni Digitali su <span className={styles.highlight}>Misura</span>
          </h1>
          <p className={styles.description}>
            Aiuto le piccole imprese a trasformare processi manuali in strumenti digitali semplici ed efficaci. 
            Il mio obiettivo è eliminare la complessità attraverso il codice.
          </p>
        </section>

        {/* Esperienza e Offerta */}
        <div className={styles.detailsGrid}>
          <div>
            <h2 className={styles.sectionTitle}>Esperienza Pratica</h2>
            <p className={styles.textSmall}>
              Dalla gestione documentale in cantiere alla creazione di dashboard aziendali, 
              mi occupo di rendere i dati accessibili e i flussi di lavoro più veloci.
            </p>
            <p className={styles.textSmall}>
              Utilizzo le tecnologie più moderne (React, Next.js, Supabase) per garantire progetti 
              rapidi, sicuri e pronti a crescere insieme all'azienda.
            </p>
          </div>

          <div className={styles.offerCard}>
            <h2 className={styles.sectionTitle}>Cosa offro</h2>
            <ul className={styles.list}>
              <li className={styles.listItem}><div className={styles.bullet} /> Digitalizzazione processi</li>
              <li className={styles.listItem}><div className={styles.bullet} /> Sistemi documentali</li>
              <li className={styles.listItem}><div className={styles.bullet} /> Automazione flussi (No-Paper)</li>
              <li className={styles.listItem}><div className={styles.bullet} /> Web App personalizzate</li>
            </ul>
          </div>
        </div>

        {/* Call to Action Semplice */}
        <section className={styles.ctaSection}>
          <p className={styles.quote}>
            "Semplificare il lavoro quotidiano attraverso la tecnologia."
          </p>

          {user ? (
            /* SE LOGGATO: Mostra il bottone per la pagina contatti */
            <Link href="/contatti">
              <button className={styles.btnContact}>
                Contattami per una consulenza
              </button>
            </Link>
          ) : (
            /* SE NON LOGGATO: Messaggio discreto o tasto Login */
            <div className={styles.authBox}>
              <p className="text-slate-400 mb-4 text-sm">Accesso riservato per richiedere consulenza.</p>
              <Link href="/login" className="text-emerald-400 font-bold hover:underline">
                Accedi per sbloccare il modulo →
              </Link>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
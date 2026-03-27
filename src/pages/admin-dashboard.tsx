import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { useRouter } from 'next/router';
import styles from '../styles/admin.module.css';

// Definiamo il tipo per le richieste per evitare errori TypeScript
interface Richiesta {
  id: string;
  created_at: string;
  email_cliente: string;
  oggetto: string;
  tipo_richiesta: string;
  impresa: string;
  descrizione: string;
}

export default function AdminDashboard() {
  const [richieste, setRichieste] = useState<Richiesta[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const ADMIN_EMAIL = 'vale.dicristofaro92@gmail.com';

  useEffect(() => {
    const checkAdminAndFetch = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();

        // 1. Protezione ferrea
        if (!user || user.email !== ADMIN_EMAIL) {
          router.push('/');
          return;
        }

        const { data, error } = await supabase
          .from('contatti')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setRichieste(data || []);
      } catch (err) {
        console.error("Errore dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    checkAdminAndFetch();
  }, [router]);


  const handleDelete = async (id: string) => {
    if (confirm("Sei sicura di voler eliminare questa richiesta?")) {
      const { error } = await supabase.from('contatti').delete().eq('id', id);
      if (!error) {
        setRichieste(prev => prev.filter(r => r.id !== id));
      } else {
        alert("Errore durante l'eliminazione: " + error.message);
      }
    }
  };

  if (loading) {
    return (
      <div className={styles.container}> {/* Il contenitore scuro dell'admin */}
        <div className={styles.loaderContainer}>
          <div className={styles.spinner}></div>
          <span className={styles.loaderText}>Caricamento Dati...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.mainTitle}>Pannello Admin</h1>

      <section className={styles.section}>
        <div className={styles.gridHeader}>
          <div>DATA</div>
          <div>CLIENTE</div>
          <div>IMPRESA</div>
          <div>TIPO</div>
          <div>OGGETTO</div>
          <div style={{ textAlign: 'center' }}>AZIONI</div>
        </div>

        <div className={styles.gridBody}>
          {richieste.map((r) => (
            <div key={r.id} className={styles.gridRow}>

              {/* Cella 1: Data */}
              <div className={styles.cell} data-label="Data:">
                {r.created_at ? new Date(r.created_at).toLocaleDateString() : '---'}
              </div>

              {/* Cella 2: Cliente (Email) */}
              <div className={`${styles.cell} ${styles.emailCell}`} data-label="Cliente:">
                {r.email_cliente}
              </div>

              {/* Cella 3: Impresa */}
              <div className={styles.cell} data-label="Impresa:">
                {r.impresa || '---'}
              </div>

              {/* Cella 4: Tipo */}
              <div className={styles.cell} data-label="Tipo:">
                <span className={styles.badge}>{r.tipo_richiesta}</span>
              </div>

              {/* Cella 5: Oggetto */}
              <div className={styles.cell} data-label="Oggetto:">
                {r.oggetto}
              </div>

              {/* Cella 6: Azioni */}
              <div className={styles.cell} data-label="Comandi:">
                <button onClick={() => handleDelete(r.id)} className={styles.btnDel}>
                  ELIMINA
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
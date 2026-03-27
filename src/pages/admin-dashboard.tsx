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

interface Profilo {
  id: string;
  nome: string;
  cognome: string;
  codice_fiscale: string;
  telefono: string;
  email: string;
  documento_id?: string; // Messo opzionale per evitare crash se la colonna non esiste
}

export default function AdminDashboard() {
  const [richieste, setRichieste] = useState<Richiesta[]>([]);
  const [utenti, setUtenti] = useState<Profilo[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const ADMIN_EMAIL = 'vale.dicristofaro92@gmail.com'; // La tua email

  useEffect(() => {
    const checkAdminAndFetch = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();

        // 1. Protezione ferrea
        if (!user || user.email !== ADMIN_EMAIL) {
          router.push('/');
          return;
        }

        // 2. Fetch dei dati con gestione errori specifica per colonna
        const [contattiRes, profiliRes] = await Promise.all([
          supabase.from('contatti').select('*').order('created_at', { ascending: false }),
          supabase.from('profili').select('*')
        ]);

        if (contattiRes.error) {
          console.error("Errore Tabella Contatti:", contattiRes.error.message);
        } else {
          setRichieste(contattiRes.data || []);
        }

        if (profiliRes.error) {
          console.error("Errore Tabella Profili:", profiliRes.error.message);
        } else {
          setUtenti(profiliRes.data || []);
        }

      } catch (err) {
        console.error("Errore generale dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    checkAdminAndFetch();
  }, [router]); // Router è l'unica dipendenza sicura qui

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

  if (loading) return <div className={styles.loading}>Verifica autorizzazioni...</div>;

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
              <div className={styles.cell}>{r.created_at ? new Date(r.created_at).toLocaleDateString() : '---'}</div>
              <div className={styles.cell} style={{ color: '#10b981' }}>{r.email_cliente}</div>
              <div className={styles.cell}>{r.impresa}</div>
              <div><span className={styles.badge}>{r.tipo_richiesta}</span></div>
              <div className={styles.cell}>{r.oggetto}</div>
              <div>
                <button onClick={() => handleDelete(r.id)} className={styles.btnDel}>ELIMINA</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
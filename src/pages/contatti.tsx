import { useState, useEffect } from "react";
import { supabase } from "../utils/supabaseClient";
import styles from '../styles/contatti.module.css';
import emailjs from '@emailjs/browser';

export default function Contatti() {
  const [loading, setLoading] = useState(false);
  const [inviato, setInviato] = useState(false);
  const [formData, setFormData] = useState({
    oggetto: '',
    tipo_richiesta: '', // Default
    impresa: '',
    descrizione: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Controllo Utente
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !user.email) {
      alert("Devi essere loggato per inviare una richiesta!");
      setLoading(false);
      return;
    }

    // 2. Salvataggio su Supabase
    const { error: dbError } = await supabase.from('contatti').insert([{
      id: user.id,
      email_cliente: user.email,
      oggetto: formData.oggetto,
      tipo_richiesta: formData.tipo_richiesta,
      impresa: formData.impresa,
      descrizione: formData.descrizione
    }]);

    if (dbError) {
      alert("Errore tecnico (Database): " + dbError.message);
      setLoading(false);
      return;
    }

    // 3. Invio Email (Solo se il DB ha accettato i dati)
    const templateParams = {
      title: formData.oggetto,
      name: user.email.split('@')[0],
      email: user.email,
      message: `Tipo: ${formData.tipo_richiesta} - Impresa: ${formData.impresa} \n\nDescrizione: ${formData.descrizione}`,
      time: new Date().toLocaleString()
    };

    emailjs.send(
      'service_g8rb6u4', // <--- METTI IL TUO SERVICE ID
      'template_fq8mkns', // <--- METTI IL TUO TEMPLATE ID
      templateParams,
      'ByehUq7P0joE5bXmW' // <--- METTI LA TUA PUBLIC KEY
    )
      .then(() => {
        setInviato(true);
      })
      .catch((err) => {
        console.error("Errore EmailJS:", err);
        alert("Richiesta archiviata, ma la notifica email non è partita.");
        setInviato(true); // Confermiamo comunque perché i dati sono nel DB
      })
      .finally(() => {
        setLoading(false);
      });
  };

  if (inviato) return (
    <div className={styles.container}>
      <div className={styles.successCard}>
        <h2 className={styles.highlight}>Richiesta Ricevuta!</h2>
        <p className={styles.text}>Grazie, Valentina ha ricevuto la tua pratica e ti risponderà a breve.</p>
        <button onClick={() => setInviato(false)} className={styles.submitBtn}>Invia un'altra richiesta</button>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.contactCard}>
        <h1 className={styles.title}>Invia <span className={styles.highlight}>Richiesta</span></h1>

        <div className={styles.formGrid}>
          <div className={styles.fullWidth}>
            <label className={styles.label}>Oggetto</label>
            <input type="text" required className={styles.input} placeholder="Es: Apertura P.IVA"
              onChange={(e) => setFormData({ ...formData, oggetto: e.target.value })} />
          </div>
          <div className={styles.group}>
            <label className={styles.label}>Tipo Richiesta</label>
            <select
              required
              className={styles.input}
              /* Usiamo value invece di selected sull'opzione */
              value={formData.tipo_richiesta || ""}
              onChange={(e) => setFormData({ ...formData, tipo_richiesta: e.target.value })}
            >
              {/* L'opzione "Seleziona..." DEVE avere value="" per combaciare con lo stato iniziale */}
              <option value="" disabled>Seleziona...</option>
              <option value="Consulenza">Consulenza</option>
              <option value="Preventivo">Preventivo</option>
              <option value="Assistenza">Assistenza</option>
            </select>
          </div>

          <div className={styles.group}>
            <label className={styles.label}>Impresa / P.IVA</label>
            <input type="text" required className={styles.input} placeholder="Nome azienda"
              onChange={(e) => setFormData({ ...formData, impresa: e.target.value })} />
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.label}>Descrizione</label>
            <textarea required className={styles.textarea} rows={4} placeholder="Dettagli..."
              onChange={(e) => setFormData({ ...formData, descrizione: e.target.value })} />
          </div>

          <button disabled={loading} className={styles.submitBtn}>
            {loading ? 'Invio in corso...' : 'Invia all\'Amministratore'}
          </button>
        </div>
      </form>
    </div>
  );
}
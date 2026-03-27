import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { useRouter } from 'next/router';
import styles from '../styles/auth.module.css';
import emailjs from '@emailjs/browser'; // <--- AGGIUNTO IMPORT

export default function Auth() {
  const router = useRouter();
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sotto gli altri stati (isRegistering, loading...)
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState({ title: "", text: "", isError: false });

  // AGGIUNGI QUESTO BLOCCO:
  useEffect(() => {
    // Se l'URL contiene ?mode=login, forza il form su Login
    if (router.query.mode === 'login') {
      setIsRegistering(false);
    }
  }, [router.query.mode]);

  // Stato unico per tutti i campi del form
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    cf: '',
    documento: '',
    telefono: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // FUNZIONE PER INVIARE L'EMAIL DI NOTIFICA
  const sendEmailNotification = async (data: any) => {
    try {
      await emailjs.send(
        'service_g8rb6u4',   // Sostituisci con il tuo Service ID di EmailJS
        'template_fq8mkns',  // Sostituisci con il tuo Template ID
        {
          admin_name: "Valentina",
          user_full_name: `${data.nome} ${data.cognome}`,
          user_email: data.email,
          user_cf: data.cf,
          user_tel: data.telefono,
          message: "Si è appena registrato un nuovo cliente nell'area riservata."
        },
        'ByehUq7P0joE5bXmW'    // Sostituisci con la tua Public Key
      );
      console.log('Email inviata all admin!');
    } catch (error) {
      console.error('Errore invio email:', error);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isRegistering) {
      // 1. Controllo Password
      if (formData.password !== formData.confirmPassword) {
        setPopupMsg({ title: "Attenzione", text: "Le password non coincidono!", isError: true });
        setShowPopup(true);
        setLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        setPopupMsg({
          title: "Password debole",
          text: "La password deve contenere almeno 6 caratteri.",
          isError: true
        });
        setShowPopup(true);
        setLoading(false);
        return;
      }

      // Log di controllo (rimuovilo dopo il test)
      console.log("Invio registrazione per:", formData.email);

      // 2. Registrazione su Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) {
        setPopupMsg({ title: "Errore", text: authError.message, isError: true });
        setShowPopup(true);
        setLoading(false);
        return;
      }

      if (authData?.user) {
        // 2. Salvataggio profilo
        // Rimuoviamo l'email dall'insert se la colonna è gestita da Auth o se causa conflitti
        const { error: profileError } = await supabase
          .from('profili')
          .insert([
            {
              id: authData.user.id,
              nome: formData.nome,
              cognome: formData.cognome,
              codice_fiscale: formData.cf,
              documento: formData.documento,
              telefono: formData.telefono,
              email: formData.email,
            },
          ]);

        if (profileError) {
          setPopupMsg({
            title: "Errore Profilo",
            text: "Account creato.",
            isError: true
          });
          setShowPopup(true);
        } else {
          // Notifica EmailJS (eseguita in background senza 'await' per non bloccare l'utente)
          sendEmailNotification(formData).catch(err => console.error("EmailJS fallito:", err));

          setPopupMsg({
            title: "Benvenuto!",
            text: "Registrazione completata.",
            isError: false
          });
          setShowPopup(true);
        }
      }
    } else {
      // LOGIN
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        setPopupMsg({ title: "Accesso Negato", text: "Credenziali errate.", isError: true });
        setShowPopup(true);
      } else {
        router.push('/');
      }
    }
    setLoading(false);
  };

  return (
    <div className={styles.container}>
      {/* POPUP MODALE */}
      {showPopup && (
        <div className={styles.overlay}>
          <div className={styles.popup}>
            <h2 className={styles.popupTitle} style={{ color: popupMsg.isError ? '#ef4444' : '#10b981' }}>
              {popupMsg.title}
            </h2>
            <p className={styles.popupText}>{popupMsg.text}</p>
            <button
              className={styles.popupBtn}
              onClick={() => {
                setShowPopup(false);
                // Se è un successo in registrazione, vai alla home dopo la chiusura
                if (!popupMsg.isError && isRegistering) router.push('/');
              }}
            >
              Chiudi
            </button>
          </div>
        </div>
      )}

      <div className={styles.authCard}>
        <h1 className={styles.title}>
          {isRegistering ? 'Crea Account' : 'Bentornato'} <br />
          <span className={styles.highlight}>
            {isRegistering ? 'Nuovo Cliente' : 'Area Riservata'}
          </span>
        </h1>
        <form onSubmit={handleAuth} className={isRegistering ? styles.formGrid : styles.formSimple}>

          {/* Campi visibili SOLO in Registrazione */}
          {isRegistering && (
            <>
              <div className={styles.group}>
                <label className={styles.label}>Nome</label>
                <input name="nome" placeholder="Inserisci il tuo nome" type="text" className={styles.input} onChange={handleChange} required />
              </div>
              <div className={styles.group}>
                <label className={styles.label}>Cognome</label>
                <input name="cognome" placeholder="Inserisci il tuo cognome" type="text" className={styles.input} onChange={handleChange} required />
              </div>
              <div className={styles.group}>
                <label className={styles.label}>Codice Fiscale</label>
                <input name="cf" placeholder="Inserisci il tuo codice fiscale" type="text" className={styles.input} onChange={handleChange} required />
              </div>
              <div className={styles.group}>
                <label className={styles.label}>N. Documento (CI)</label>
                <input name="documento" placeholder="Inserisci il numero del documento" type="text" className={styles.input} onChange={handleChange} required />
              </div>
              <div className={styles.group}>
                <label className={styles.label}>Telefono</label>
                <input name="telefono" placeholder="Inserisci il tuo numero di telefono" type="tel" className={styles.input} onChange={handleChange} required />
              </div>
            </>
          )}

          {/* Campi sempre visibili (Login e Registrazione) */}
          <div className={isRegistering ? styles.fullWidth : styles.group}>
            <label className={styles.label}>Email</label>
            <input name="email" placeholder="nomecognome@esempio.com" type="email" className={styles.input} onChange={handleChange} required />
          </div>

          <div className={styles.group}>
            <label className={styles.label}>Password</label>
            <input name="password" placeholder="********" type="password" className={styles.input} onChange={handleChange} required />
          </div>

          {isRegistering && (
            <div className={styles.group}>
              <label className={styles.label}>Ripeti Password</label>
              <input name="confirmPassword" placeholder="********" type="password" className={styles.input} onChange={handleChange} required />
            </div>
          )}

          <button disabled={loading} className={styles.submitBtn}>
            {loading ? 'Elaborazione...' : (isRegistering ? 'Registrati' : 'Entra ora')}
          </button>
        </form>

        <div className={styles.toggleContainer}>
          <button onClick={() => setIsRegistering(!isRegistering)} className={styles.toggleBtn}>
            {isRegistering ? 'Hai già un account? Accedi' : 'Non hai un account? Registrati qui'}
          </button>
        </div>
      </div>
    </div>
  );
}
import styles from "../styles/dovesono.module.css";

export default function DoveSono() {
  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        
        <header className={styles.header}>
          <h1 className={styles.title}>
            Consulenza <span className={styles.highlight}>On-Site</span>
          </h1>
          <p className={styles.subtitle}>
            La digitalizzazione non si fa a tavolino, ma dove nascono i processi. 
            Mi sposto direttamente presso la tua realtà per ottimizzare i tuoi flussi di lavoro.
          </p>
        </header>

        <div className={styles.grid}>
          {/* Card Logistica */}
          <div className={styles.cardLogistica}>
            <div>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                Area di Intervento
              </h2>
              
              <p className="text-slate-400 mb-6 leading-relaxed">
                Ho base a <strong>Corfinio (AQ)</strong> e opero principalmente nelle province limitrofe, garantendo una presenza fisica costante.
              </p>

              <ul className={styles.list}>
                {['Interventi presso sedi aziendali', 'Analisi dei processi dal vivo', 'Affiancamento e formazione'].map((item) => (
                  <li key={item} className={styles.listItem}>
                    <div className={styles.bullet}></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-[10px] text-slate-500 italic border-t border-slate-800 pt-4">
              * Sessioni remote disponibili per consulenze preliminari.
            </div>
          </div>

          {/* Card Metodo */}
          <div className={styles.cardMetodo}>
            <div className={styles.step}>
              <div className={styles.dot}></div>
              <h3 className="text-white font-bold text-lg mb-1">Rilevamento Criticità</h3>
              <p className="text-slate-400 text-xs">Identifico i passaggi manuali che rallentano la tua attività.</p>
            </div>

            <div className={styles.step}>
              <div className={styles.dot}></div>
              <h3 className="text-white font-bold text-lg mb-1">Ingegnerizzazione</h3>
              <p className="text-slate-400 text-xs">Sviluppo software su misura per rendere i flussi automatici.</p>
            </div>

            <div className={styles.step}>
              <div className={styles.dot}></div>
              <h3 className="text-white font-bold text-lg mb-1">Messa in Produzione</h3>
              <p className="text-slate-400 text-xs">Implemento la soluzione direttamente nei tuoi sistemi.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
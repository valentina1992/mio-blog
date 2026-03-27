import Head from "next/head";
import styles from "../styles/index.module.css"; // Import come modulo

export default function Home() {
  const posts = [
    {
      id: 1,
      title: "Digitalizzazione Processi",
      date: "26 Mar",
      excerpt: "Trasformo faldoni cartacei in web app rapide.",
      tag: "Case Study"
    },
    {
      id: 2,
      title: "Automazione Dati",
      date: "25 Mar",
      excerpt: "Basta inserire dati su tre sistemi diversi.",
      tag: "Efficienza"
    },
    {
      id: 3,
      title: "Perché il Su Misura?",
      date: "24 Mar",
      excerpt: "Il software che si adatta a te, non viceversa.",
      tag: "Business"
    },
  ];

  return (
    <div className={styles.containerHome}>
      <Head>
        <title>MioBlog | Soluzioni Digitali</title>
      </Head>

      <main className={styles.mainContent}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Soluzioni Digitali per <br />
            <span className={styles.gradientText}>Imprese Reali</span>
          </h1>
          <p className={styles.subtitle}>
            Analisi e automazione on-site. Trasformo processi lenti in sistemi veloci e sicuri.
          </p>
        </section>

        <div className={styles.gridHome}>
          {posts.map((post) => (
            <article key={post.id} className={styles.cardHome}>
              <div className={styles.cardTop}>
                <span className={styles.tagHome}>{post.tag}</span>
                <span className={styles.dateHome}>{post.date}</span>
              </div>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
              <div className={styles.footerCard}>
                Approfondisci →
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
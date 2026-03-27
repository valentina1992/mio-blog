import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Menu from "../components/Menu"; // Usiamo i percorsi relativi per sicurezza

export default function App({ Component, pageProps }: AppProps) {
  const currentYear = new Date().getFullYear();
  return (
    <div className="flex flex-col bg-slate-950 text-slate-100">

      {/* Il Menu rimane fisso in alto */}
      <Menu />

      <main className="flex-grow w-full flex flex-col justify-center">
        <Component {...pageProps} />
      </main>

      {/* Footer stilizzato Dark */}
      <footer className="w-full border-t border-slate-900 bg-[#05090f] mt-auto">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6 sm:py-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-600 gap-4 sm:gap-0">

          {/* Blocco Sviluppatore: Si centra su mobile, a sinistra su desktop */}
          <div className="flex items-center justify-center sm:justify-start gap-4 py-2">
            <span className="text-slate-300 text-sm">
              &copy; {currentYear} | Developed by <strong className="text-slate-400">Valentina Di Cristofaro</strong>
            </span>

            {/* Separatore sottile */}
            <div className="w-[1px] h-4 bg-slate-800 hidden sm:block"></div>

            {/* Icona LinkedIn come Immagine */}
            <a
              href="https://www.linkedin.com/in/valentina-di-cristofaro-858aa2119/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center transition-transform hover:scale-110"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                alt="LinkedIn"
                className="w-5 h-5 brightness-90 hover:brightness-110 transition-all"
                style={{ filter: 'invert(40%) sepia(10%) saturate(400%) fallback' }}
              />
            </a>
          </div>

          {/* Blocco Status: Sotto lo sviluppatore su mobile, a destra su desktop */}
          <div className="flex items-center gap-2 font-bold tracking-widest text-[10px] bg-slate-900/50 sm:bg-transparent px-3 py-1 sm:p-0 rounded-full">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            STATUS: ONLINE
          </div>

        </div>
      </footer>
    </div>
  );
}
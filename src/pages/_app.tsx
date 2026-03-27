import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Menu from "../components/Menu"; // Usiamo i percorsi relativi per sicurezza

export default function App({ Component, pageProps }: AppProps) {
  const currentYear = new Date().getFullYear();
  return (
    /* h-screen blocca l'altezza alla finestra del browser, overflow-hidden evita scroll inutili */
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100">

      {/* Il Menu rimane fisso in alto */}
      <Menu />

      <main className="flex-grow overflow-hidden w-full flex flex-col justify-center">
        <Component {...pageProps} />
      </main>

      {/* Footer stilizzato Dark */}
      <footer className="w-full border-t border-slate-900 bg-[#05090f] mt-auto">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6 sm:py-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-600 gap-4 sm:gap-0">

          {/* Blocco Sviluppatore: Si centra su mobile, a sinistra su desktop */}
          <div className="flex items-center text-center sm:text-left">
            <span>
              &copy; {currentYear} | Developed by <strong className="text-slate-400">Valentina Di Cristofaro</strong>
            </span>

            {/* Icona LinkedIn: SVG incorporato (Opzione 1 consigliata) */}
            <a
              href="https://www.linkedin.com/in/valentina-di-cristofaro-74944b119"
              target="_blank"
              rel="noopener noreferrer"
              className="ms-3 text-slate-400 hover:text-[#0077b5] transition-colors flex items-center"
              title="Profilo LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="block" // Assicura che l'SVG sia trattato come blocco per l'allineamento
              >
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H3.337v7.225h1.606zm-1.56-8.264c.564 0 1.022-.444 1.022-1.013a1.011 1.011 0 0 0-2.045.013c0 .569.457 1.013 1.023 1.013h.002zm11.455 8.264V9.714c0-1.894-1.01-2.776-2.362-2.776-1.091 0-1.58.6-1.854.985V6.169H9.039c.021.453 0 7.225 0 7.225h1.606V9.692c0-.404.03-.808.148-1.098.324-.808 1.062-1.644 2.308-1.644 1.628 0 2.28 1.238 2.28 3.051v3.324h1.606z" />
              </svg>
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
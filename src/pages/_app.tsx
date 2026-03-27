import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Menu from "../components/Menu"; // Usiamo i percorsi relativi per sicurezza

export default function App({ Component, pageProps }: AppProps) {
  return (
    /* h-screen blocca l'altezza alla finestra del browser, overflow-hidden evita scroll inutili */
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100">

      {/* Il Menu rimane fisso in alto */}
      <Menu />

      <main className="flex-grow overflow-hidden w-full flex flex-col justify-center">
        <Component {...pageProps} />
      </main>

      {/* Footer stilizzato Dark */}
      <footer className="w-full border-t border-slate-900 bg-[#05090f]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8 flex justify-between items-center text-xs text-slate-600">
          <div>&copy; 2026 MioBlog</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            STATUS: ONLINE
          </div>
        </div>
      </footer>

    </div>
  );
}
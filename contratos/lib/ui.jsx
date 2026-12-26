import Head from "next/head";
import { useState } from "react";
import { signals } from "./catalog.mjs";

const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  down: "m6 9 6 6 6-6",
  external: "M6 18 18 6M7 6h11v11",
  find: "M17 10.5A6.5 6.5 0 1 1 4 10.5a6.5 6.5 0 1 1 13 0ZM15.5 15.5 21 21",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  link: "m9 15 6-6m-4-3 2-2a5 5 0 0 1 7 7l-3 3m-4 4-2 2a5 5 0 0 1-7-7l3-3",
  sort: "M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4",
  unica: "M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM5 20v-1a7 5 0 0 1 14 0v1",
  anulacion: "M4 5h16v14H4zM9 9l6 6m0-6-6 6",
  plazo: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
  desierto: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 12h8"
};
export function Icon({ name }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>;
}

export function Frame({ title, description, method, children }) {
  return <>
    <Head><title>{title + " · Ayudario"}</title><meta name="description" content={description} /></Head>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header>
      <a className="brand" href="/" aria-label="Ayudario, inicio">
        <svg viewBox="0 0 38 38" width="36" height="36" aria-hidden="true">
          <path fill="currentColor" d="M18 3C8 3 3 10 3 19s6 16 15 16h17V18C35 9 28 3 18 3Z"/>
          <path d="M12 25 20 12l7 13M15 21h9" fill="none" stroke="#f4efdf" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4"/>
          <circle cx="29" cy="8" r="5" fill="#d8e98b"/>
        </svg>
        <span>ayudario<b>.</b></span>
      </a>
      <nav aria-label="Principal">
        <a href="/">Ayudas</a>
        <a href="/contratos/" aria-current={method ? undefined : "page"}>Contratos</a>
        <a href="/contratos/metodologia/" aria-current={method ? "page" : undefined}>Metodología</a>
      </nav>
    </header>
    <main id="contenido">{children}</main>
    <footer>
      <span>Ayudario · Contratación pública en España</span>
      <a href="/contratos/alertas.json" download><Icon name="download" /> Descargar datos (JSON)</a>
    </footer>
  </>;
}

export function CopyLink() {
  const [label, setLabel] = useState("Copiar enlace");
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel("Enlace copiado");
    } catch { setLabel("Copia la URL del navegador"); }
  }
  return <button type="button" className="copy" onClick={copy} aria-live="polite">
    <Icon name="link" />{label}
  </button>;
}

export function Signal({ code }) {
  return <span className={"signal s-" + code}><Icon name={code} />{signals[code]}</span>;
}

export function Drawing() {
  return <svg className="art" viewBox="0 0 390 260" aria-hidden="true" fill="none">
    <defs>
      <pattern id="engrave" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="m0 5 5-5" stroke="#496955" strokeWidth=".8" />
      </pattern>
    </defs>
    <ellipse cx="198" cy="223" rx="151" ry="9" fill="#e1e4d6" />
    <circle cx="231" cy="124" r="107" fill="#e3ead7" />
    <path d="M35 178C-6 60 162-4 283 47s87 150-10 181" stroke="#8fa083" strokeDasharray="3 6" />
    <path d="m322 39 5 16 16 5-16 5-5 16-5-16-16-5 16-5zm-274 92 4 10 10 4-10 3-4 11-3-11-11-3 11-4z" fill="#93a451"/>
    <g stroke="#284b3c" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(-8 165 150)">
        <rect x="79" y="46" width="164" height="170" fill="#a9c19c" rx="6"/>
        <rect x="86" y="52" width="164" height="170" fill="url(#engrave)" rx="6"/>
      </g>
      <g transform="rotate(5 185 128)">
        <path d="M103 32q0-6 6-6h127l38 37v148q0 6-6 6H109q-6 0-6-6Z" fill="#fffef8"/>
        <path d="M236 26v31q0 6 6 6h32" fill="#d7e78e"/>
        <path d="M123 47h38m-38 7h17m-17 112h129m-129 11h94m-94 11h109m-109 11h48" stroke="#8b9b80"/>
        <path d="M131 92l53-27 53 27v6H131z" fill="#dbe4c8"/>
        <path d="m145 90 39-19 39 19z" fill="url(#engrave)"/>
        <path d="M137 98v44h94V98Z" fill="url(#engrave)"/>
        {[139, 159, 179, 199, 219].map(x => <g key={x} transform={"translate(" + x + " 0)"} fill="#fffef8">
          <path d="M0 98h10v5H0zm2 5h6v34H2zm-2 34h10v5H0z"/>
        </g>)}
        <path d="M132 142h104v5H132zm-6 5h116v5H126z" fill="#e4ebda"/>
      </g>
      <path d="m285 178 14-14 56 50q9 8 0 17t-17 0z" fill="#204b3a"/>
      <path d="m301 193 13-13 6 6-13 13z" fill="#f3e7c7"/>
      <circle cx="256" cy="136" r="59" fill="#d8e98b" />
      <circle cx="256" cy="136" r="50" fill="#f9f9e9" />
      <g transform="rotate(5 256 136)">
        <path d="M219 121h73m-73 16h59m-59 16h72" stroke="#dae995" strokeWidth="11"/>
        <path d="M219 121h73m-73 16h59m-59 16h72" strokeWidth="2.5"/>
      </g>
      <path d="M211 115q10-21 31-26" stroke="#fff" strokeWidth="3" />
    </g>
  </svg>;
}

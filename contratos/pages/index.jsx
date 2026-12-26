import { useState, useEffect } from "react";
import data from "../data/alertas.json";
import { euros, fmt, levels, selectAlerts, signals } from "../lib/catalog.mjs";
import { Frame, Drawing, Signal, Icon } from "../lib/ui";

export function getStaticProps() {
  const { revision, alertas } = data;
  // Only the detail pages need source lists and editorial notes.
  const rows = alertas.map(({ id, titulo, organo, expediente, nivel, senal, territorio,
    lote, hecho, importe, concepto, publicado }) => ({ id, titulo, organo, expediente,
      nivel, senal, territorio, lote, hecho, importe, concepto, publicado }));
  return { props: { revision, rows } };
}

const blank = { q: "", nivel: "", territorio: "", senal: "", orden: "" };
const orders = { "": "Más recientes", antiguas: "Más antiguas", importe: "Mayor importe" };
const options = choices => Object.entries(choices).map(([v, label]) =>
  <option key={v} value={v}>{label}</option>);

function Filter({ label, value, onChange, choices, placeholder }) {
  return <label className="field">
    <span>{label}</span>
    <div className="control">
      <select value={value} onChange={onChange}>
        <option value="">{placeholder}</option>
        {options(choices)}
      </select>
      <Icon name="down" />
    </div>
  </label>;
}

export default function Alerts({ revision, rows }) {
  const [filters, setFilters] = useState(blank);
  const regions = [...new Set(rows.map(row => row.territorio))].sort((a,b) => a.localeCompare(b, "es"));
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const allowed = {
      nivel: levels, territorio: rows.map(row => row.territorio),
      senal: Object.keys(signals), orden: Object.keys(orders)
    };
    const next = { ...blank, q: (params.get("q") || "").slice(0, 120) };
    for (const [key, values] of Object.entries(allowed)) {
      if (values.includes(params.get(key))) next[key] = params.get(key);
    }
    setFilters(next);
  }, [rows]);

  function update(next) {
    setFilters(next);
    const query = new URLSearchParams(Object.entries(next).filter(([, value]) => value)).toString();
    window.history.replaceState(window.history.state, "", location.pathname + (query ? "?" + query : ""));
  }
  const field = key => ({
    value: filters[key], onChange: event => update({ ...filters, [key]: event.target.value })
  });
  const result = selectAlerts(rows, filters);
  const active = filters.q || filters.nivel || filters.territorio || filters.senal;
  const reset = <button type="button" className="reset" onClick={() => update(blank)}>Limpiar filtros</button>;
  return <Frame title="Alertas de contratación pública en España"
    description="Consulta expedientes públicos de ayuntamientos, comunidades autónomas y ministerios. Revisa las señales, su contexto y los documentos originales.">
    <section className="hero">
      <div>
        <p className="eyebrow"><span aria-hidden="true">✳</span> Observatorio de contratación · España</p>
        <h1>Contratos públicos <em>bajo la lupa.</em></h1>
        <p className="intro">Explora qué ha llamado la atención en cada expediente y consulta los documentos oficiales. Una alerta por sí sola no demuestra una irregularidad.</p>
        <a className="read" href="/contratos/metodologia/">Cómo revisamos los contratos <Icon name="arrow" /></a>
      </div>
      <Drawing />
    </section>
    <section aria-labelledby="alerts">
      <div className="filters" role="search" aria-label="Filtrar alertas">
        <label className="field search">
          <span>Buscar</span>
          <div className="control"><Icon name="find" />
            <input type="search" placeholder="Contrato, órgano o expediente" maxLength={120} {...field("q")} />
          </div>
        </label>
        <Filter label="Administración" {...field("nivel")} choices={Object.fromEntries(levels.map(v => [v,v]))} placeholder="Todos los niveles" />
        <Filter label="Territorio" {...field("territorio")} choices={Object.fromEntries(regions.map(v => [v,v]))} placeholder="Toda España" />
        <Filter label="Señal" {...field("senal")} choices={signals} placeholder="Todas las señales" />
      </div>
      <noscript>Activa JavaScript para filtrar. Puedes leer todas las fichas a continuación.</noscript>
      <div className="toolbar">
        <h2 id="alerts" aria-live="polite">{result.length} {result.length === 1 ? "alerta" : "alertas"}</h2>
        {active ? reset : <span className="updated">Revisión del {fmt(revision)}</span>}
        <label className="order">
          <Icon name="sort" />
          <select aria-label="Ordenar por" {...field("orden")}>{options(orders)}</select>
          <Icon name="down" />
        </label>
      </div>
      {result.length ? <ul className="entries">{result.map(row =>
        <li key={row.id}>
          <a className="entry" href={"/contratos/" + row.id + "/"}>
            <div className="subject">
              <div className="meta"><time dateTime={row.publicado}>{fmt(row.publicado)}</time>
                <span>{row.nivel}</span><span>{row.territorio}</span>
              </div>
              <h3>{row.titulo}</h3>
              <p>{row.organo}{row.lote && " · Lote " + row.lote}</p>
            </div>
            <Signal code={row.senal} />
            <div className="amount">
              <strong>{euros(row.importe)}</strong>
              <small>{row.concepto.split(" · ")[0]}</small>
            </div>
            <span className="open"><Icon name="arrow" /></span>
          </a>
        </li>)}</ul> : <div className="empty">
          <h3>Sin coincidencias</h3><p>Prueba con otro término o amplía la selección.</p>{reset}
        </div>}
      <p className="note">Selección manual de expedientes. La fecha corresponde al documento de referencia. Los importes pueden ser estimaciones, presupuestos u ofertas y no se deben sumar.</p>
    </section>
  </Frame>;
}

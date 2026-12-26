import data from "../data/alertas.json";
import { euros, fmt } from "../lib/catalog.mjs";
import { Frame, CopyLink, Signal, Icon } from "../lib/ui";

export function getStaticPaths() {
  return { paths: data.alertas.map(({ id }) => ({ params: { id } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { row: data.alertas.find(item => item.id === params.id) } };
}

export default function Detail({ row }) {
  const facts = [
    ["Expediente", row.expediente], ...(row.lote ? [["Lote", row.lote]] : []),
    ["Administración", row.nivel], ["Territorio", row.territorio], ["Procedimiento", row.procedimiento],
    ["Ofertas recibidas", row.ofertas ?? "Sin determinar"], ["Estado documentado", row.estado],
    ["Fecha del documento", fmt(row.publicado)], ["Revisión de la ficha", fmt(row.revisado)]
  ];
  return <Frame title={row.titulo} description={row.hecho}>
    <div className="actions">
      <a href="/contratos/"><Icon name="back" /> Todas las alertas</a><CopyLink />
    </div>
    <article>
      <div className="lead">
        <Signal code={row.senal} />
        <h1>{row.titulo}</h1>
        <p>{row.organo}</p>
      </div>
      <div className="detail">
        <div className="story">
          <h2>Qué consta en el expediente</h2><p>{row.hecho}</p>
          <h2>Cómo interpretarlo</h2><p>{row.contexto}</p>
          <h2>Qué queda por comprobar</h2><p>{row.pendiente}</p>
          <h2>Fuentes oficiales</h2>
          <ul className="sources">{row.fuentes.map(source =>
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.nombre}<Icon name="external" />
              </a>
              <p>{source.localizador}</p>
            </li>)}
          </ul>
        </div>
        <aside aria-label="Datos del expediente">
          <strong>{euros(row.importe)}</strong><small>{row.concepto}</small>
          <dl>{facts.map(([name, value]) =>
            <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        </aside>
      </div>
      <p className="note">Una alerta por sí sola no acredita una irregularidad. <a href="/contratos/metodologia/">Consulta los criterios de revisión</a>.</p>
    </article>
  </Frame>;
}

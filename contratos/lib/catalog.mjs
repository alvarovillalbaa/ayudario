export const signals = {
  unica: "Una sola oferta",
  anulacion: "Pliegos anulados",
  plazo: "Cambio de plazo",
  desierto: "Sin adjudicación"
};
export const levels = ["Local", "Autonómico", "Estatal"];

const nonempty = value => typeof value === "string" && value.trim().length > 0;
const dateOK = value => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
const normalize = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const required = ["titulo", "organo", "territorio", "expediente", "procedimiento", "estado",
  "concepto", "hecho", "contexto", "pendiente"];

export function validate(data) {
  if (!dateOK(data?.revision) || !nonempty(data.cobertura) || !Array.isArray(data.alertas)) {
    throw new Error("Faltan fecha de revisión, cobertura o alertas");
  }
  const ids = new Set(["metodologia", "index", "404", "500"]);
  const keys = new Set();
  for (const row of data.alertas) {
    const fail = field => { throw new Error(`Ficha ${row.id}: revisa ${field}`); };
    if (!nonempty(row.id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(row.id) || ids.has(row.id)) fail("id");
    ids.add(row.id);
    for (const field of required) if (!nonempty(row[field])) fail(field);
    if (!levels.includes(row.nivel) || !Object.hasOwn(signals, row.senal)) fail("nivel o señal");
    if (row.lote !== null && !nonempty(row.lote)) fail("lote");
    const key = [row.organo, row.expediente, row.lote ?? ""].map(normalize).join("|");
    if (keys.has(key)) fail("expediente y lote duplicados");
    keys.add(key);
    if (!dateOK(row.publicado) || !dateOK(row.revisado) ||
        row.publicado > row.revisado || row.revisado > data.revision) fail("fechas");
    if (row.importe !== null && (!Number.isFinite(row.importe) || row.importe < 0)) fail("importe");
    if (row.ofertas !== null && (!Number.isSafeInteger(row.ofertas) || row.ofertas < 0)) fail("ofertas");
    if (row.senal === "unica" && row.ofertas !== 1) fail("oferta única");
    if (!Array.isArray(row.fuentes) || !row.fuentes.length) fail("fuentes");
    for (const source of row.fuentes) {
      if (!nonempty(source.nombre) || !nonempty(source.localizador) ||
          !URL.canParse(source.url) || new URL(source.url).protocol !== "https:") fail("fuente");
    }
  }
}

export function selectAlerts(rows, { q = "", nivel, territorio, senal, orden } = {}) {
  const words = normalize(q).split(/\s+/);
  return rows.filter(row => {
    if ((nivel && row.nivel !== nivel) || (territorio && row.territorio !== territorio) ||
        (senal && row.senal !== senal)) return false;
    const terms = normalize([row.titulo, row.organo, row.expediente, row.territorio, row.hecho,
      row.lote && "lote " + row.lote, signals[row.senal]].join(" "));
    return words.every(word => terms.includes(word));
  }).sort((a, b) => {
    if (orden === "importe" && a.importe !== b.importe) return (b.importe ?? -1) - (a.importe ?? -1);
    return orden === "antiguas" ? a.publicado.localeCompare(b.publicado) : b.publicado.localeCompare(a.publicado);
  });
}

const formatAmount = new Intl.NumberFormat("es-ES", {
  style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2, useGrouping: "always"
});
export const euros = amount => amount === null ? "No consta" : formatAmount.format(amount);
const formatDate = new Intl.DateTimeFormat("es-ES", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
});
export const fmt = date => formatDate.format(new Date(date));

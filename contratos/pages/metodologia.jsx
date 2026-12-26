import data from "../data/alertas.json";
import { fmt } from "../lib/catalog.mjs";
import { Frame, Signal, Icon } from "../lib/ui";

export function getStaticProps() {
  const { cobertura, revision } = data;
  return { props: { cobertura, revision } };
}

export default function Method({ cobertura, revision }) {
  return <Frame method title="Cómo revisamos los contratos"
    description="Fuentes, alcance y límites de las alertas de contratación pública de Ayudario.">
    <div className="actions"><a href="/contratos/"><Icon name="back" /> Todas las alertas</a></div>
    <article className="method story">
      <p className="eyebrow">Metodología · Revisión del {fmt(revision)}</p>
      <h1>Cómo revisamos <em>los contratos.</em></h1>
      <p>Seleccionamos expedientes que plantean una pregunta concreta y enlazamos el documento que permite comprobarla. Una señal sirve para orientar la revisión. Por sí sola no acredita fraude ni responsabilidad de una persona o empresa.</p>
      <h2>Qué cubre esta edición</h2><p>{cobertura}</p>
      <p>Las fichas se actualizan a mano. La fecha de cada entrada corresponde al anuncio de referencia o a la resolución. Una publicación puede llegar semanas después de la adjudicación. La ausencia de una ficha no implica que hayamos revisado el expediente.</p>
      <h2>Qué significa cada señal</h2>
      <ul className="criteria">
        <li><Signal code="anulacion" /><p>Un tribunal anuló los pliegos. Explicamos el motivo y el alcance de su decisión. Una anulación no prueba intencionalidad.</p></li>
        <li><Signal code="unica" /><p>El órgano recibió una sola oferta en el expediente o lote señalado. Revisamos cómo pudieron influir las condiciones del contrato y la especialización del mercado.</p></li>
        <li><Signal code="plazo" /><p>Una rectificación cambió el plazo. Importan la fecha de comunicación, las condiciones que se modificaron y el tiempo para adaptar las propuestas.</p></li>
        <li><Signal code="desierto" /><p>El procedimiento o lote terminó sin adjudicación. Distinguimos entre falta de ofertas, retiradas e inadmisiones cuando la fuente lo permite.</p></li>
      </ul>
      <h2>Cómo leer las cifras</h2>
      <p>Identificamos órgano, expediente y lote para separar los contratos de sus sucesivos anuncios. El valor estimado puede incluir prórrogas. El presupuesto, la oferta seleccionada y el dinero finalmente pagado son magnitudes distintas. Cada ficha indica a qué corresponde la cifra y qué se sabe del IVA.</p>
      <p>Un cero necesita respaldo documental. Si las fuentes difieren o falta un dato, lo indicamos. Los enlaces señalan el apartado o la página para poder contrastar el resumen.</p>
      <h2>Correcciones</h2>
      <p>Si hay una nueva resolución o detectas un error, <a href="https://github.com/alvarovillalbaa/ayudario/issues/new" rel="noreferrer">propón una corrección en GitHub</a> con el expediente, el dato a revisar y el enlace oficial. El aviso será público. Omite cualquier dato personal.</p>
    </article>
  </Frame>;
}

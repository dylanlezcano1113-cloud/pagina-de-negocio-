import { useState } from "react";

function DetalleProducto({ producto, color, whatsapp, alCerrar }) {
  const [fotoActual, setFotoActual] = useState(0);

  const listaFotos = producto.fotos || [producto.imagen];
  const mensaje = "Hola! Quiero comprar la " + producto.titulo + " de (" + producto.precio + ")";
  const urlWhatsapp = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(mensaje);

  return (
    <div className="fondo-ventana" onClick={alCerrar}>
      <div className="ventana" onClick={(e) => e.stopPropagation()}>
        <button className="btn-cerrar" onClick={alCerrar}>
          X Cerrar
        </button>

        <img
          src={listaFotos[fotoActual]}
          alt={producto.titulo}
          className="foto-grande"
        />

        {listaFotos.length > 1 && (
          <div className="miniaturas">
            {listaFotos.map(function (foto, indice) {
              return (
                <img
                  key={indice}
                  src={foto}
                  alt="Vista"
                  onClick={() => setFotoActual(indice)}
                  className={fotoActual === indice ? "miniatura activa" : "miniatura"}
                />
              );
            })}
          </div>
        )}

        <small className="tipo">{producto.tipo}</small>
        <h3>{producto.titulo}</h3>
        <p>{producto.descripcionLarga || producto.texto}</p>

        <strong className="precio" style={{ color: color }}>
          {producto.precio}
        </strong>

        <a
          href={urlWhatsapp}
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp"
        >
          Comprar por WhatsApp
        </a>
      </div>
    </div>
  );
}

export default DetalleProducto;
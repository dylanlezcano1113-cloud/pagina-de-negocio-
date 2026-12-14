function Tarjeta({ producto, color, whatsapp, alHacerClic }) {
  const mensaje = "Hola! Quiero comprar la  " + producto.titulo + " de (" + producto.precio + ")";
  const urlWhatsapp = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(mensaje);

  return (
    <div className="tarjeta" onClick={alHacerClic} style={{ cursor: "pointer" }}>
      <img src={producto.imagen} alt={producto.titulo} className="foto-producto" />

      <div className="tarjeta-contenido">
        <small className="tipo">{producto.tipo}</small>
        <h4>{producto.titulo}</h4>
        <p>{producto.texto}</p>

        <strong className="precio" style={{ color: color }}>
          {producto.precio}
        </strong>

        <a
          href={urlWhatsapp}
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp"
          onClick={(e) => e.stopPropagation()}
        >
          Comprar por WhatsApp
        </a>
      </div>
    </div>
  );
}

export default Tarjeta;
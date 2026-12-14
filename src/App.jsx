import { useState } from "react";
import "./App.css";
import { local } from "./datosLocal";
import Tarjeta from "./components/Tarjeta";
import DetalleProducto from "./components/DetalleProducto";

function App() {
  const [filtro, setFiltro] = useState("Todos");
  const [productoAbierto, setProductoAbierto] = useState(null);

  let productosParaMostrar = local.productos;

  if (filtro !== "Todos") {
    productosParaMostrar = local.productos.filter(function (item) {
      return item.tipo === filtro;
    });
  }

  return (
    <div>
      {/* Encabezado */}
      <header className="barra">
        <h1>{local.nombre}</h1>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      {/* Portada */}
      <section
        id="inicio"
        className="portada"
        style={{
          backgroundImage: "url(" + local.imagenLocal + ")",
          borderBottom: "4px solid " + local.color,
        }}
      >
        <div className="portada-fondo">
          <h2>{local.nombre}</h2>
          <p>{local.descripcion}</p>
        </div>
      </section>

      {/* Catálogo */}
      <section id="catalogo" className="contenedor">
        <h3>Catálogo</h3>

        <div className="botones-filtro">
          <button onClick={() => setFiltro("Todos")}>Todos</button>
          <button onClick={() => setFiltro("Oferta")}>Oferta</button>
          <button onClick={() => setFiltro("Destacado")}>Destacado</button>
          <button onClick={() => setFiltro("Sin tag")}>Sin tag</button>
        </div>

        <div className="grilla">
          {productosParaMostrar.map(function (item) {
            return (
              <Tarjeta
                key={item.id}
                producto={item}
                color={local.color}
                whatsapp={local.whatsapp}
                alHacerClic={() => setProductoAbierto(item)}
              />
            );
          })}
        </div>
      </section>

      {/* Datos*/}
      <section id="contacto" className="contenedor caja">
        <h3>Información del local</h3>
        <p><strong>Dirección:</strong> {local.direccion}</p>
        <p><strong>Horario:</strong> {local.horario}</p>
        <p><strong>Teléfono:</strong> {local.telefono}</p>
      </section>

      {productoAbierto && (
        <DetalleProducto
          producto={productoAbierto}
          color={local.color}
          whatsapp={local.whatsapp}
          alCerrar={() => setProductoAbierto(null)}
        />
      )}
    </div>
  );
}

export default App;
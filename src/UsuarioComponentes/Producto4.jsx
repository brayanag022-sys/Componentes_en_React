import '../estilosCss/Producto4.css';

const TarjetaTailwind = () => {
    let titulo = "Iphone 17 pro max"
    let descripcion = "Es el dispositivo más premium de Apple."
  return (
    <div className="tailwind-card">
      <div className="tailwind-caja-azul"></div>
      <h3 className="tailwind-titulo">{titulo}</h3>
      <p className="tailwind-cuerpo">{descripcion}</p>
      <button className="tailwind-boton">LEER MÁS</button>
    </div>
  );
};

export default TarjetaTailwind

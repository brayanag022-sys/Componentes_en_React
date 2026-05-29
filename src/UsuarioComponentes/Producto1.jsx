import '../estilosCss/Producto1.css';

const TarjetaProducto = () => {
 
    let titulo = "Silla Elegante";
    let precio =  "100.000";
    let descripcion =  "Silla comoda para el hogar.";
 

  return (
    <div className="tarjeta_producto">
      <div className="tarjeta_producto_hijo">
        <p>{descripcion}</p>
      </div>
      <h4 className="tarjeta_producto_titulo">{titulo}</h4>
      <strong className="tarjeta_producto_precio">${precio}</strong>
    </div>
  );
};

export default TarjetaProducto

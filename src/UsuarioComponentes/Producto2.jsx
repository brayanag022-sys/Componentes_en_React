import '../estilosCss/Producto2.css';

export const FormularioNewsletter = () => {
  
  return (
    <div className="newsletter-contenedor">
      <h2 className="newsletter-encabezado">BOLETÍN</h2>
      <p className="newsletter-texto">
        Actualizate cada semana con la información más importante directo en tu bandeja de entrada.
      </p>
      <input 
        type="email" 
        placeholder="Ingresa tu email" 
        className="newsletter-insertar" 
      />
      <button className="newsletter-boton">
        CLICK
      </button>
    </div>
  );
};

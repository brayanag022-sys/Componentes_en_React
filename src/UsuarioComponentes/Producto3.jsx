import '../estilosCss/Producto3.css';

const ListaBotones = () => {

    const listaBotones = [
  { id: 1, texto: "Comprar Audífonos Gamer", subtexto: "$120.000", color: "#f43f5e" },
  { id: 2, texto: "Ver Mouse RGB", subtexto: "$80.000", color: "#3b82f6" },
  { id: 3, texto: "Agregar Teclado Mecánico", subtexto: "$250.000", color: "#22c55e" }
];

  return (
    <div className='marco-gris'> 
    <div className="botones">
      {listaBotones.map((boton) => (
        <button 
          key={boton.id} 
          className="btn-sp"
          style={{ backgroundColor: boton.color }}
        >
          <div className="btn-titulo">{boton.texto}</div>
          <div className="btn-subtitulo">{boton.subtexto}</div>
        </button>
      ))}
    </div>
    </div>
  );
};

export default ListaBotones

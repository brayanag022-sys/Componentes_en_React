import '../estilosCss/UsuarioEstilos.css'
const CardUsuario = () => {
    // codigo js//
    let nombreUsuario = "Brayan"
    let apellidoUsuario= "Angarita"
    let celularUsuario="1025587469"
    
    return(
        /*html*/
        <div className='Contenedor-usuario'>
            <p className='info-tex'>Nombre usuario: <span className='info-des'>{nombreUsuario}</span></p>
            <p className='info-tex'>Apellido usuario: <span className='info-des'>{apellidoUsuario}</span></p>
            <p className='info-tex'>Celular usuario: <span className='info-des'>{celularUsuario}</span></p>
            <button className='Ver-mas'>Ver mas</button>
        </div>

    );
}
export default CardUsuario

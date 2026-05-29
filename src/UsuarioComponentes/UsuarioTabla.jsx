import React from 'react';
import '../estilosCss/TablaEstilos.css';

const UsuarioTabla = () => {
    const pedidos = [
        { cod: 'P001', nombre: 'Queso Azul', cant: '20', unidad: 'kg' },
        { cod: 'P002', nombre: 'Queso Parmesano', cant: '10', unidad: 'kg' },
        { cod: 'P003', nombre: 'Queso Mozzarella', cant: '50', unidad: 'kg' },
        { cod: 'P004', nombre: 'Queso Paisa', cant: '30', unidad: 'kg' },
    ];

    return (
        <div className="contenedor-principal">
            <table>
                <thead>
                    <tr>
                        <th>Codigo Productos</th>
                        <th>Nombre de Productos</th>
                        <th>Cantidad Comprada</th>
                        <th>Unidad de medida</th>
                    </tr>
                </thead>
                <tbody>
                    {pedidos.map((p, i) => (
                        <tr key={i}>
                            <td>{p.cod}</td>
                            <td>{p.nombre}</td>
                            <td>{p.cant}</td>
                            <td>{p.unidad}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UsuarioTabla;

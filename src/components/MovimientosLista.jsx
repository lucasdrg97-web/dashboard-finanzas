export const MovimientosLista = ({ movimientos, eliminarMovimiento }) => {
    return (
        <table className="movimientos-table">
            <thead>
                <tr>
                    <th>Tipo</th>
                    <th>Categoría</th>
                    <th>Cantidad</th>
                    <th>Fecha</th>
                    <th>Descripción</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody>
                {movimientos.map(mov => (
                    <tr key={mov.id}>
                        <td>{mov.tipo}</td>
                        <td>{mov.categoria}</td>
                        <td>{mov.cantidad} €</td>
                        <td>{mov.fecha}</td>
                        <td>{mov.descripcion}</td>
                        <td>
                            <button 
                                className="btn-eliminar"
                                onClick={() => eliminarMovimiento(mov.id)}
                            >
                                Eliminar
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

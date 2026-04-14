import { MovimientosLista } from "../components/MovimientosLista"
import { useNavigate } from "react-router-dom"

export const Movimientos = ({ movimientos, eliminarMovimiento }) => {

    const navegar = useNavigate();

    if (movimientos.length === 0){
        return (
            <div className="container fade-in">
                <h2>Lista de movimientos vacía</h2>
                <p>Registra un nuevo movimiento.</p>

                <button 
                    className="btn-dashboardNuevo" 
                    onClick={() => navegar("/nuevo")}
                >
                    Añadir movimiento
                </button>
            </div>
        )
    }

    return (
        <div className="container fade-in">
            <h2>Movimientos</h2>

            <MovimientosLista 
                movimientos={movimientos}
                eliminarMovimiento={eliminarMovimiento}
            />
        </div>
    )
}

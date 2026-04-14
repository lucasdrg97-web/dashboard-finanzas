import { ResumenCard } from "../components/ResumenCard"
import { useEstadisticasFinanzas } from "../hooks/useEstadisticasFianzas"
import { Movimientos } from "./Movimientos"
import { GraficoPorCategoria } from "../components/GraficoPorCategoria"
import { useNavigate } from "react-router-dom"
import { GraficoBarrasDia } from "../components/GraficoBarrasDia"

export const DashboardFinanzas = ({ movimientos }) => {

    const navegar = useNavigate();

    const { 
        totalIngresos, 
        totalGastos, 
        balance, 
        gastosPorCategoria,
        gastosPorDia,
        ingresosMesActual, 
        gastosMesActual, 
        balanceMesActual, 
        categoriasMesActual 
    } = useEstadisticasFinanzas(movimientos);

    if (movimientos.length === 0 ) {
        return (
            <div className="containerVacio">
                <h2>Tu Dashboard está vacío</h2>
                <p>Aún no has registrado ningún movimiento.</p>

                <button   className="btn-dashboardNuevo" onClick={() => navegar("/nuevo")}>
                    Añadir movimiento
                </button>
            </div>
        );
    }

    return (
        <>
            <div className="container fade-in">
                <h2>Dashborard de finanzas</h2>
            
                <div className="resumenCard">
                    <ResumenCard 
                        titulo="Ingreso"
                        valor={totalGastos}
                        color="green"
                    />
                    <ResumenCard 
                        titulo="Gastos"
                        valor={totalGastos}
                        color="red"
                    />
                    <ResumenCard 
                        titulo="Balance"
                        valor={balance}
                        color={balance >= 0 ? "green" : "red"}
                    />
                </div>

                <h3>Gastos por categoria</h3>
                <GraficoPorCategoria data={gastosPorCategoria}/>

                <h3>Gastos por dia</h3>
                <GraficoBarrasDia data={gastosPorDia} />

                <h3>Resumen del mes</h3>
                <div className="resumenCard">
                    <ResumenCard 
                    titulo="Ingresos del mes" 
                    valor={ingresosMesActual} 
                    color="#4CAF50" />

                    <ResumenCard 
                    titulo="Gastos del mes" 
                    valor={gastosMesActual} 
                    color="#E53935" />

                    <ResumenCard 
                    titulo="Balance del mes" 
                    valor={balanceMesActual} 
                    color={balanceMesActual >= 0 ? "green" : "red"} />
                </div>
            </div>
        </>
    )
}

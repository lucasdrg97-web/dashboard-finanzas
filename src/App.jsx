import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { DashboardFinanzas } from "./pages/DashboardFinanzas";
import { Movimientos } from "./pages/Movimientos";
import { CrearMovimientos } from "./pages/CrearMovimientos";
import { useMovimientos } from "./hooks/useMovimientos";
import { useEffect } from "react";


export const App = () => {

    useEffect(() => {
        const modo = localStorage.getItem("modoOscuro") === "true";
        if (modo) document.body.classList.add("dark");
    }, []);


    const { movimientos, agregarMovimiento, eliminarMovimiento, editarMovimiento } = useMovimientos();

    return (
        <>
            <BrowserRouter>
                <button 
                    className="btn-darkmode"
                    onClick={() => {
                        document.body.classList.toggle("dark");
                        localStorage.setItem("modoOscuro", document.body.classList.contains("dark"));
                    }}
                >
                    🌙 / ☀️
                </button>

                <nav className="rutasFianzas">
                    <Link to="/">Dashboard</Link>
                    <Link to="/movimientos">Movimientos</Link>
                    <Link to="/nuevo">Nuevo</Link>
                    
                </nav>

                <Routes>
                    <Route path="/" element={
                        <DashboardFinanzas 
                            movimientos={movimientos}
                        />} />
                    <Route path="/movimientos" element={
                        <Movimientos
                            movimientos={movimientos}
                            eliminarMovimiento={eliminarMovimiento}
                        /> } />
                    <Route path="/nuevo" element={
                        <CrearMovimientos 
                            agregarMovimiento={agregarMovimiento}
                        />}/>
                    
                </Routes>
            </BrowserRouter>
        </>
    )
}

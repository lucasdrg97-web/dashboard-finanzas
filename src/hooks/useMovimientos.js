import { useState } from "react";
import { v4 as uuid } from "uuid";
import { useEffect } from "react";

export const useMovimientos = () => {

    const [movimientos, setMovimientos] = useState([]);

    const agregarMovimiento = (mov) => {
        setMovimientos([...movimientos, 
            {
                ...mov, 
                id: uuid(),
                fecha: new Date(mov.fecha).toISOString().slice(0, 10)
            }]);
    };

    const eliminarMovimiento = (id) => {
        setMovimientos(movimientos.filter(m => m.id !== id));
    };

    const editarMovimiento = ( id, datosActualizados ) => {
        setMovimientos(movimientos.map(m => m.id === id ? {...m, ...datosActualizados } : m ) );
    };

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("movimientos"));
        if (data) {
            setMovimientos(data);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("movimientos", JSON.stringify(movimientos));
    }, [movimientos]);

    return {
        movimientos,
        agregarMovimiento,
        eliminarMovimiento,
        editarMovimiento
    };
};

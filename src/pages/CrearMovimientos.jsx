import { useState } from "react"

export const CrearMovimientos = ({ agregarMovimiento }) => {

    const [tipo, setTipo] = useState("gasto");
    const [cantidad, setCantidad] = useState("");
    const [categoria, setCategoria] = useState("");
    const [fecha, setFecha] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if ( !cantidad || !categoria || !fecha ) {
            alert("Por favor completa todos los campos obligatorios");
            return;
        }

        agregarMovimiento({
            tipo,
            cantidad: Number(cantidad),
            categoria,
            fecha,
            descripcion
        });

        //RESETEAR FORMULARIO
        setCantidad('');
        setCategoria('');
        setFecha('');
        setDescripcion('');
        setTipo('gasto');
    };

    return (
        <>
            <div className="container fade-in">
                <h2>Nuevo movimiento</h2>
            
                <form onSubmit={handleSubmit} className="formCrearMovimiento">
                    <label>
                        Tipo:
                        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                            <option value="ingreso">Ingreso</option>
                            <option value="gasto">Gasto</option>
                        </select>
                    </label>

                    <label>
                        Cantidad:
                        <input 
                        type="number"
                        value={cantidad}
                        onChange={(e) => setCantidad(e.target.value)}
                        required
                        />
                    </label>

                    <label>
                        Categoria:
                        <input 
                        type="text"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                        required
                        />
                    </label>

                    <label>
                        Fecha:
                        <input 
                        type="date"
                        value={fecha}
                        onChange={(e) => setFecha(e.target.value)}
                        required
                        />
                    </label>

                    <label>
                        Descripcion:
                        <input 
                        type="text"
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        required
                        />
                    </label>

                    <button type="submit">Añadir</button>
                </form>
            </div>
        </>
    )
}

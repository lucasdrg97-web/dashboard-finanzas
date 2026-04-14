export const ResumenCard = ({ titulo, valor, color }) => {
    return (
        <div className="resumen-card" style={{ borderBottomColor: color }}>
            <h3>{titulo}</h3>
            <p className="valor">{valor} €</p>
        </div>
    );
};

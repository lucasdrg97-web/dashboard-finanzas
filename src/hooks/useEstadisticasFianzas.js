export const useEstadisticasFinanzas = (movimientos) => {

    const hoy = new Date();
    const mesActual = hoy.getMonth();
    const añoActual = hoy.getFullYear();

    const totalIngresos = movimientos
        .filter(m => m.tipo === "ingreso")
        .reduce((acc, mov) => acc + mov.cantidad, 0);

    const totalGastos = movimientos
        .filter(m => m.tipo === "gasto")
        .reduce((acc, mov) => acc + mov.cantidad, 0);

    const gastosPorCategoria = movimientos
        .filter(m => m.tipo === "gasto")
        .reduce (( acc, mov ) => {
            if (!acc[mov.categoria]) {
                acc[mov.categoria] = 0;
            }
            acc[mov.categoria] += mov.cantidad;
            return acc;
        }, {});

    const gastosPorDia = movimientos
        .filter(m => m.tipo === "gasto")
        .reduce((acc, mov) => {
            if(!acc[mov.fecha]) {
                acc[mov.fecha] = 0;
            }
            acc[mov.fecha] += mov.cantidad;
            return acc;
        }, {});

    const movimientosMesActual = movimientos.filter(m => {
        const fecha = new Date(m.fecha);
        return (
            fecha.getMonth() === mesActual &&
            fecha.getFullYear() === añoActual
        );
    });

    const ingresosMesActual = movimientosMesActual
    .filter(m => m.tipo === "ingreso")
    .reduce((acc, mov) => acc + mov.cantidad, 0);

    const gastosMesActual = movimientosMesActual
        .filter(m => m.tipo === "gasto")
        .reduce((acc, mov) => acc + mov.cantidad, 0);

    const categoriasMesActual = movimientosMesActual
        .filter(m => m.tipo === "gasto")
        .reduce((acc, mov) => {
            if (!acc[mov.categoria]) acc[mov.categoria] = 0;
            acc[mov.categoria] += mov.cantidad;
            return acc;
    }, {});

    const balanceMesActual = ingresosMesActual - gastosMesActual;
    const balance = totalIngresos - totalGastos;
    

    return {
        totalIngresos,
        totalGastos,
        balance,
        gastosPorCategoria,
        gastosPorDia,
        ingresosMesActual,
        gastosMesActual,
        balanceMesActual,
        categoriasMesActual
    };
};

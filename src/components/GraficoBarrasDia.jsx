import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const GraficoBarrasDia = ({ data }) => {

    const dataArray = Object.entries(data).map(([fecha, valor]) => ({
        fecha,
        valor
    }));

    return (
        <BarChart width={400} height={300} data={dataArray}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="fecha" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="valor" fill="#82ca9d" />
        </BarChart>
    );
};

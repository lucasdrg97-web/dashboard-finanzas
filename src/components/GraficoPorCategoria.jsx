import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export const GraficoPorCategoria = ({ data }) => {

    const colores = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];

    const dataArray = Object.entries(data).map(([categoria, valor]) => ({
        name: categoria,
        value: valor
    }));

    return (
        <PieChart width={350} height={300}>
            <Pie
                data={dataArray}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
            >
                {dataArray.map((entry, index) => (
                    <Cell key={index} fill={colores[index % colores.length]} />
                ))}
            </Pie>
            <Tooltip />
            <Legend />
        </PieChart>
    );
};

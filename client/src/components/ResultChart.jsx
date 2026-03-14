import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Resultchart = () => {
    const data = [
        { name: 'JAN', value: 35, fill: '#3b82f6' },
        { name: 'FEB', value: 55, fill: '#f97316' },
        { name: 'MAR', value: 30, fill: '#3b82f6' },
        { name: 'APR', value: 70, fill: '#f97316' }, // Highlighted month
        { name: 'MAY', value: 45, fill: '#3b82f6' },
        { name: 'JUN', value: 25, fill: '#f97316' },
    ];

    return (
        <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Result</h2>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition">
                    Check Now
                </button>
            </div>

            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} >

                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" focusable={false}/>
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9ca3af', fontSize: 12 }}
                            focusable={false}
                        />
                        <YAxis hide />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar  dataKey="value" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Resultchart;



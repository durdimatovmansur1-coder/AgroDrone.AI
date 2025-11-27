import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const data = [
  {
    name: 'An\'anaviy usul',
    xarajat: 1000,
    samaradorlik: 60,
  },
  {
    name: 'AgroDrone AI',
    xarajat: 400,
    samaradorlik: 95,
  },
];

export const CostChart = () => {
  return (
    <div className="w-full h-[300px] bg-agro-surface/50 backdrop-blur-sm p-4 rounded-xl border border-agro-green/20">
      <h3 className="text-xl font-bold mb-4 text-center text-agro-green">Xarajat va Samaradorlikni Taqqoslash</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#10b981', color: '#fff' }}
            cursor={{fill: 'rgba(255,255,255,0.05)'}}
          />
          <Legend />
          <Bar dataKey="xarajat" name="Xarajat ($/gektar)" fill="#ef4444" radius={[4, 4, 0, 0]}>
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 1 ? '#10b981' : '#ef4444'} />
              ))}
          </Bar>
          <Bar dataKey="samaradorlik" name="Samaradorlik (%)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
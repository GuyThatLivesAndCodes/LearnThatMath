'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

interface ErrorGraphProps {
  data: Array<{
    step: number;
    name: string;
    progress: number;
    status: string;
  }>;
}

export default function ErrorGraph({ data }: ErrorGraphProps) {
  const getColor = (status: string) => {
    switch (status) {
      case 'complete':
        return '#22c55e'; // green
      case 'error':
        return '#ef4444'; // red
      default:
        return '#94a3b8'; // gray
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Solution Progress Analysis</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="step" label={{ value: 'Step Number', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'Progress (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
                    <p className="font-bold">{data.name}</p>
                    <p className="text-sm">Progress: {data.progress}%</p>
                    <p className="text-sm capitalize">Status: {data.status}</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Bar dataKey="progress" name="Step Progress">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.status)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 text-sm text-gray-600">
        <p className="mb-2"><span className="inline-block w-4 h-4 bg-green-500 mr-2"></span>Completed steps</p>
        <p className="mb-2"><span className="inline-block w-4 h-4 bg-red-500 mr-2"></span>Error detected at this step</p>
        <p><span className="inline-block w-4 h-4 bg-gray-400 mr-2"></span>Remaining steps</p>
      </div>
    </div>
  );
}

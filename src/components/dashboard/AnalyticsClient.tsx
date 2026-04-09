"use client";

import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from 'recharts';

type AnalyticsClientProps = {
  stockDistribution: { name: string, value: number, color: string }[];
  topSearchedData: { name: string, searches: number }[];
  totalValueMAD: number;
};

export function AnalyticsClient({ stockDistribution, topSearchedData, totalValueMAD }: AnalyticsClientProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10">
      
      {/* Total Financial Summary Card */}
      <div className="col-span-12 md:col-span-4 bg-surface-container-low rounded-xl p-6 relative overflow-hidden flex flex-col justify-center border border-outline-variant/10 shadow-lg group">
        <div className="relative z-10 flex flex-col items-center justify-center text-center h-full gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
            <span className="material-symbols-outlined text-[32px]">account_balance_wallet</span>
          </div>
          <div>
            <p className="text-xs font-bold text-outline uppercase tracking-widest mb-1">Financial Summary</p>
            <h4 className="text-3xl font-extrabold text-white tracking-tighter">
              {totalValueMAD.toLocaleString('fr-MA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="text-sm text-outline ml-2">MAD</span>
            </h4>
            <p className="text-xs text-on-surface-variant mt-2 font-medium">Estimated value of current valid stock</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <span className="material-symbols-outlined text-[150px]">monitoring</span>
        </div>
      </div>

      {/* Pie Chart: Stock Distribution */}
      <div className="col-span-12 md:col-span-4 bg-surface-container-low border border-outline-variant/10 rounded-xl p-6 shadow-lg">
        <h4 className="text-sm font-bold text-white mb-4">Stock Distribution</h4>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stockDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {stockDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#131b2e', border: '1px solid #434655', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#fff', fontWeight: 'bold' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#c4c7c5' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart: Top Searched Medications */}
      <div className="col-span-12 md:col-span-4 bg-surface-container-low border border-outline-variant/10 rounded-xl p-6 shadow-lg">
         <h4 className="text-sm font-bold text-white mb-4">Top Searched In Your Area</h4>
         <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={topSearchedData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
            >
              <XAxis type="number" hide />
              <YAxis 
                type="category" 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#c4c7c5', fontSize: 11, fontWeight: 500 }} 
                width={120}
              />
              <Tooltip 
                cursor={{ fill: '#434655', opacity: 0.2 }}
                contentStyle={{ backgroundColor: '#131b2e', border: '1px solid #434655', borderRadius: '12px', color: '#fff' }}
              />
              <Bar dataKey="searches" radius={[0, 4, 4, 0]} barSize={20}>
                {topSearchedData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={'#b4c5ff'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}

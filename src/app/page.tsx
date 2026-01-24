'use client';

import {useState} from 'react';

type Unit = 'C' | 'F' | 'K';

export default function Home() {
  const [value, setValue] = useState<number>(0);
  const [unit, setUnit] = useState<Unit>('C');

  const conversions = {
    C: {
      C: value,
      F: (value * 9 / 5) + 32,
      K: value + 273.15,
    },
    F: {
      C: (value - 32) * 5 / 9,
      F: value,
      K: (value - 32) * 5 / 9 + 273.15,
    },
    K: {
      C: value - 273.15,
      F: (value - 273.15) * 9 / 5 + 32,
      K: value,
    }
  };

  const results = [
    {label: 'Celsius', val: conversions[unit].C.toFixed(2), symbol: '°C'},
    {label: 'Fahrenheit', val: conversions[unit].F.toFixed(2), symbol: '°F'},
    {label: 'Kelvin', val: conversions[unit].K.toFixed(2), symbol: 'K'}
  ];

  return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
        <main className="flex w-full max-w-md flex-col gap-8 rounded-xl bg-white p-8 shadow-lg dark:bg-zinc-900">
          <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 text-center">
            Conversor de Temperatura
          </h1>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Valor de entrada
              </label>
              <input
                  type="number"
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-200 p-3 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  placeholder="0"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Unidad original
              </label>
              <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as Unit)}
                  className="w-full rounded-lg border border-zinc-200 p-3 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              >
                <option value="C">Celsius (°C)</option>
                <option value="F">Fahrenheit (°F)</option>
                <option value="K">Kelvin (K)</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <h2 className="mb-4 text-lg font-semibold text-zinc-700 dark:text-zinc-300">
              Resultados:
            </h2>
            <ul className="space-y-3">
              {results.map((res) => (
                  <li
                      key={res.label}
                      className="flex items-center justify-between rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800"
                  >
                <span className="font-medium text-zinc-600 dark:text-zinc-400">
                  {res.label}
                </span>
                    <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                  {res.val} {res.symbol}
                </span>
                  </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
  );
}


import React from 'react';
import { Weather, Stressor, Result } from '../types';
import { SunnyIcon, CloudyIcon, RainyIcon, StormyIcon } from './WeatherIcons';

interface ResultCardProps {
  weather: Weather | null;
  stressor: Stressor | null;
  result: Result | null;
  onReset: () => void;
}

const weatherMeta: Record<Weather, { icon: React.ReactNode; color: string }> = {
  '맑음': { icon: <SunnyIcon />, color: 'bg-yellow-100' },
  '구름': { icon: <CloudyIcon />, color: 'bg-slate-200' },
  '비': { icon: <RainyIcon />, color: 'bg-blue-100' },
  '천둥번개': { icon: <StormyIcon />, color: 'bg-indigo-200' },
};

export const ResultCard: React.FC<ResultCardProps> = ({ weather, stressor, result, onReset }) => {
  const meta = weather ? weatherMeta[weather] : null;

  if (!result) {
    return null;
  }

  return (
    <div className="flex flex-col items-center w-full max-w-2xl animate-fade-in">
      <div className={`w-full ${meta?.color || 'bg-gray-100'} rounded-2xl shadow-xl p-8`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12">{meta?.icon}</div>
            <div>
              <p className="text-sm text-slate-600">오늘의 마음</p>
              <h3 className="text-xl font-bold text-slate-800">{weather}</h3>
            </div>
          </div>
          <div className="text-right">
             <p className="text-sm text-slate-600">고민의 원인</p>
             <p className="font-semibold bg-white/50 px-3 py-1 rounded-full text-slate-700">{stressor}</p>
          </div>
        </div>

        <div className="bg-white/80 p-6 rounded-lg text-center mb-6">
          <p className="text-lg md:text-xl font-medium text-slate-800 leading-relaxed whitespace-pre-wrap">
            {result.encouragement}
          </p>
        </div>
        
        <div className="bg-white/80 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-slate-800 mb-4">💡 마음을 돌보는 방법</h4>
          <ul className="space-y-3 text-slate-700">
            {result.strategies.map((strategy, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-500 font-bold mr-3">✓</span>
                <span>{strategy}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        onClick={onReset}
        className="mt-8 bg-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
      >
        처음으로 돌아가기
      </button>
    </div>
  );
};

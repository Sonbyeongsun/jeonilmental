import React, { useState, useCallback } from 'react';
import { Step, Weather, Stressor, Result } from './types';
import { generateEncouragement } from './services/geminiService';
import { SunnyIcon, CloudyIcon, RainyIcon, StormyIcon } from './components/WeatherIcons';
import { ResultCard } from './components/ResultCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { FeedbackModal } from './components/FeedbackModal';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.Initial);
  const [selectedWeather, setSelectedWeather] = useState<Weather | null>(null);
  const [selectedStressor, setSelectedStressor] = useState<Stressor | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);

  const handleStart = () => {
    setStep(Step.SelectWeather);
  };

  const handleWeatherSelect = (weather: Weather) => {
    setSelectedWeather(weather);
    setStep(Step.SelectStressor);
  };

  const handleStressorSelect = useCallback(async (stressor: Stressor) => {
    if (!selectedWeather) return;

    setSelectedStressor(stressor);
    setStep(Step.ShowResult);
    setIsLoading(true);
    setError(null);

    try {
      const newResult = await generateEncouragement(selectedWeather, stressor);
      setResult(newResult);
      // Fix: Added curly braces to the catch block to fix syntax error.
    } catch (err) {
      setError('메시지를 생성하는 데 실패했습니다. 잠시 후 다시 시도해주세요.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedWeather]);

  const handleReset = () => {
    setStep(Step.Initial);
    setSelectedWeather(null);
    setSelectedStressor(null);
    setResult(null);
    setError(null);
    setIsLoading(false);
  };

  const renderContent = () => {
    switch (step) {
      case Step.Initial:
        return (
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">마음 날씨</h1>
            <p className="text-slate-600 mb-8 text-lg">전일고 학생들의 오늘 마음 날씨는 어떤가요?</p>
            <button
              onClick={handleStart}
              className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              마음 날씨 알아보기
            </button>
          </div>
        );
      case Step.SelectWeather:
        return (
          <div className="w-full max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-8">오늘의 마음 날씨를 선택해주세요.</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <WeatherButton weather="맑음" icon={<SunnyIcon />} onClick={handleWeatherSelect} />
              <WeatherButton weather="구름" icon={<CloudyIcon />} onClick={handleWeatherSelect} />
              <WeatherButton weather="비" icon={<RainyIcon />} onClick={handleWeatherSelect} />
              <WeatherButton weather="천둥번개" icon={<StormyIcon />} onClick={handleWeatherSelect} />
            </div>
          </div>
        );
      case Step.SelectStressor:
        const stressors: Stressor[] = ['성적 스트레스', '친구 관계', '가족 관계', '진로 고민', '건강 문제', '기타'];
        return (
          <div className="w-full max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">어떤 고민이 있나요?</h2>
            <p className="text-slate-600 mb-8">마음을 더 잘 이해하기 위한 질문이에요.</p>
            <div className="flex flex-wrap justify-center gap-4">
              {stressors.map((stressor) => (
                <StressorButton key={stressor} stressor={stressor} onClick={handleStressorSelect} />
              ))}
            </div>
          </div>
        );
      case Step.ShowResult:
        if (isLoading) {
          return <LoadingSpinner />;
        }
        if (error) {
          return (
            <div className="text-center text-red-500">
              <p>{error}</p>
              <button onClick={handleReset} className="mt-4 bg-gray-500 text-white font-bold py-2 px-6 rounded-full hover:bg-gray-600">
                다시 시도하기
              </button>
            </div>
          );
        }
        return (
          <ResultCard
            weather={selectedWeather}
            stressor={selectedStressor}
            result={result}
            onReset={handleReset}
          />
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 to-indigo-200 p-4">
      <div className="bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-4xl min-h-[500px] flex items-center justify-center transition-all duration-500">
        {renderContent()}
      </div>
       <footer className="text-center text-slate-500 mt-6">
        <p>전일고등학교 학생들을 응원합니다.</p>
        <button
          onClick={() => setShowFeedbackModal(true)}
          className="mt-2 text-sm text-slate-500 hover:text-blue-600 hover:underline transition-colors"
        >
          피드백 보내기
        </button>
      </footer>
      <FeedbackModal isOpen={showFeedbackModal} onClose={() => setShowFeedbackModal(false)} />
    </main>
  );
};

interface WeatherButtonProps {
  weather: Weather;
  icon: React.ReactNode;
  onClick: (weather: Weather) => void;
}

const WeatherButton: React.FC<WeatherButtonProps> = ({ weather, icon, onClick }) => (
  <button
    onClick={() => onClick(weather)}
    className="group flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-500"
  >
    <div className="w-20 h-20 mb-3">{icon}</div>
    <span className="text-lg font-semibold text-slate-800">{weather}</span>
  </button>
);

interface StressorButtonProps {
  stressor: Stressor;
  onClick: (stressor: Stressor) => void;
}

const StressorButton: React.FC<StressorButtonProps> = ({ stressor, onClick }) => (
  <button
    onClick={() => onClick(stressor)}
    className="bg-slate-100 text-slate-700 font-semibold py-3 px-6 rounded-full shadow-sm hover:bg-blue-500 hover:text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105"
  >
    {stressor}
  </button>
);

export default App;
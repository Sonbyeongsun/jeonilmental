
export enum Step {
  Initial,
  SelectWeather,
  SelectStressor,
  ShowResult,
}

export type Weather = '맑음' | '구름' | '비' | '천둥번개';

export type Stressor = '성적 스트레스' | '친구 관계' | '가족 관계' | '진로 고민' | '건강 문제' | '기타';

export interface Result {
  encouragement: string;
  strategies: string[];
}


export interface CurrentWeather {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
  };
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  }[];
  visibility: number;
  wind: { speed: number };
  sys: { sunrise: number; sunset: number };
}

export interface ForecastItem {
  dt: number;
  dt_txt: string;
  main: { temp: number };
  weather: { icon: string; description: string }[];
}

export interface ForecastWeather {
  list: ForecastItem[];
}
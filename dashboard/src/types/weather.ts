export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  weatherCode: number;
  windSpeed: number;
  windDirection: number;
  uvIndex: number;
  pressure: number;
  precipitationProbability: number;
}

export interface HourlyWeather {
  time: string[];
  temperature: number[];
  precipitationProbability: number[];
  uvIndex: number[];
  weatherCode: number[];
}

export interface DailyWeather {
  temperatureMax: number;
  temperatureMin: number;
  precipitationProbabilityMax: number;
  uvIndexMax: number;
  sunrise: string;
  sunset: string;
  windSpeedMax: number;
}

export interface DailyForecast {
  date: string;
  temperatureMax: number;
  temperatureMin: number;
  precipitationProbabilityMax: number;
  weatherCode: number;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyWeather;
  daily: DailyWeather;
  forecast: DailyForecast[];
}

package com.weathertracker.service;

import com.weathertracker.dto.response.ForecastDto;
import com.weathertracker.dto.response.WeatherDto;

public interface WeatherService {
    WeatherDto getCurrentWeather(String city);
    ForecastDto getForecast(String city);
}

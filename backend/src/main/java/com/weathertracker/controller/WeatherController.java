package com.weathertracker.controller;

import com.weathertracker.dto.response.ForecastDto;
import com.weathertracker.dto.response.WeatherDto;
import com.weathertracker.service.WeatherService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/weather")
@RequiredArgsConstructor
public class WeatherController {

    private final WeatherService weatherService;

    @GetMapping("/current/{city}")
    public ResponseEntity<WeatherDto> getCurrentWeather(@PathVariable String city) {
        return ResponseEntity.ok(weatherService.getCurrentWeather(city));
    }

    @GetMapping("/forecast/{city}")
    public ResponseEntity<ForecastDto> getForecast(@PathVariable String city) {
        return ResponseEntity.ok(weatherService.getForecast(city));
    }
}

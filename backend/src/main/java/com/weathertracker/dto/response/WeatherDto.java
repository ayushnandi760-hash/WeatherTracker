package com.weathertracker.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class WeatherDto {
    private String city;
    private Double temperature;
    private Double humidity;
    private Double windSpeed;
    private Double pressure;
    private String condition;
}

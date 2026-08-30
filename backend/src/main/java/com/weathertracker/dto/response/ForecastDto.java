package com.weathertracker.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ForecastDto {
    private String city;
    private List<ForecastItem> list;

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class ForecastItem {
        private String dateTime;
        private Double temperature;
        private Double humidity;
        private Double windSpeed;
        private Double pressure;
        private String condition;
    }
}

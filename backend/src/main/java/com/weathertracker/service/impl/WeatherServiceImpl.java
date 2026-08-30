package com.weathertracker.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.weathertracker.dto.response.ForecastDto;
import com.weathertracker.dto.response.WeatherDto;
import com.weathertracker.service.WeatherService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.ArrayList;
import java.util.List;

@Service
public class WeatherServiceImpl implements WeatherService {

    private static final Logger log = LoggerFactory.getLogger(WeatherServiceImpl.class);

    private final String apiKey;
    private final String apiUrl;
    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public WeatherServiceImpl(
            @Value("${openweather.api.key}") String apiKey,
            @Value("${openweather.api.url}") String apiUrl) {
        this.apiKey = apiKey;
        this.apiUrl = apiUrl;
        this.restClient = RestClient.create();
        this.objectMapper = new ObjectMapper();
    }

    @Override
    public WeatherDto getCurrentWeather(String city) {
        String url = UriComponentsBuilder.fromUriString(apiUrl + "/weather")
                .queryParam("q", city)
                .queryParam("appid", apiKey)
                .queryParam("units", "metric")
                .toUriString();

        try {
            String responseStr = restClient.get()
                    .uri(url)
                    .retrieve()
                    .body(String.class);
            JsonNode response = objectMapper.readTree(responseStr);
            if (response == null) {
                throw new RuntimeException("Failed to fetch weather data");
            }
            return extractWeatherDto(response);
        } catch (Exception e) {
            log.error("Error fetching weather for city: {}", city, e);
            throw new RuntimeException("Error fetching weather for city: " + city, e);
        }
    }

    @Override
    public ForecastDto getForecast(String city) {
        String url = UriComponentsBuilder.fromUriString(apiUrl + "/forecast")
                .queryParam("q", city)
                .queryParam("appid", apiKey)
                .queryParam("units", "metric")
                .toUriString();

        try {
            String responseStr = restClient.get()
                    .uri(url)
                    .retrieve()
                    .body(String.class);
            JsonNode response = objectMapper.readTree(responseStr);
            if (response == null) {
                throw new RuntimeException("Failed to fetch forecast data");
            }

            JsonNode listNode = response.get("list");
            List<ForecastDto.ForecastItem> items = new ArrayList<>();
            if (listNode != null && listNode.isArray()) {
                for (JsonNode node : listNode) {
                    items.add(ForecastDto.ForecastItem.builder()
                            .dateTime(node.get("dt_txt").asText())
                            .temperature(node.get("main").get("temp").asDouble())
                            .humidity(node.get("main").get("humidity").asDouble())
                            .windSpeed(node.get("wind").get("speed").asDouble())
                            .pressure(node.get("main").get("pressure").asDouble())
                            .condition(node.get("weather").get(0).get("main").asText())
                            .build());
                }
            }

            return ForecastDto.builder()
                    .city(response.get("city").get("name").asText())
                    .list(items)
                    .build();
        } catch (Exception e) {
            log.error("Error fetching forecast for city: {}", city, e);
            throw new RuntimeException("Error fetching forecast for city: " + city, e);
        }
    }

    private WeatherDto extractWeatherDto(JsonNode node) {
        return WeatherDto.builder()
                .city(node.get("name").asText())
                .temperature(node.get("main").get("temp").asDouble())
                .humidity(node.get("main").get("humidity").asDouble())
                .windSpeed(node.get("wind").get("speed").asDouble())
                .pressure(node.get("main").get("pressure").asDouble())
                .condition(node.get("weather").get(0).get("main").asText())
                .build();
    }
}

package com.weathertracker.scheduler;

import com.weathertracker.dto.response.WeatherDto;
import com.weathertracker.entity.Alert;
import com.weathertracker.repository.AlertRepository;
import com.weathertracker.service.EmailService;
import com.weathertracker.service.WeatherService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class AlertScheduler {

    private final AlertRepository alertRepository;
    private final WeatherService weatherService;
    private final EmailService emailService;

    @Scheduled(fixedRate = 300000) // 5 minutes = 300,000 ms
    public void processAlerts() {
        log.info("Starting alert processing...");
        List<Alert> activeAlerts = alertRepository.findByActiveTrue();

        for (Alert alert : activeAlerts) {
            try {
                WeatherDto current = weatherService.getCurrentWeather(alert.getCity());
                Double valueToCheck = extractValueByParameter(current, alert.getParameter());

                if (valueToCheck != null && isConditionMet(valueToCheck, alert.getThresholdValue(), alert.getOperator())) {
                    emailService.sendAlertEmail(alert, current, valueToCheck);
                    
                    // Optional: Deactivate alert after triggering or keep it active
                    // alert.setActive(false);
                    // alertRepository.save(alert);
                }
            } catch (Exception e) {
                log.error("Error processing alert ID {}: {}", alert.getId(), e.getMessage());
            }
        }
        log.info("Finished alert processing.");
    }

    private Double extractValueByParameter(WeatherDto weather, String parameter) {
        return switch (parameter.toUpperCase()) {
            case "TEMPERATURE" -> weather.getTemperature();
            case "HUMIDITY" -> weather.getHumidity();
            case "WIND_SPEED" -> weather.getWindSpeed();
            case "PRESSURE" -> weather.getPressure();
            default -> null; // RAIN might need forecast or different field
        };
    }

    private boolean isConditionMet(Double actualValue, Double threshold, String operator) {
        return switch (operator.toUpperCase()) {
            case "GREATER_THAN" -> actualValue > threshold;
            case "LESS_THAN" -> actualValue < threshold;
            case "EQUAL_TO" -> actualValue.equals(threshold);
            default -> false;
        };
    }
}

package com.weathertracker.service;

import com.weathertracker.entity.Alert;
import com.weathertracker.dto.response.WeatherDto;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendAlertEmail(Alert alert, WeatherDto weatherDto, Double triggeredValue) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(alert.getUser().getEmail());
        message.setSubject("Weather Alert Triggered for " + alert.getCity());

        String text = String.format(
                "Hello %s,\n\n" +
                "Your weather alert for %s has been triggered!\n" +
                "Condition: %s %s %.2f\n" +
                "Current Value: %.2f\n" +
                "Time: %s\n\n" +
                "Stay safe!\nWeather Tracker Team",
                alert.getUser().getName(),
                alert.getCity(),
                alert.getParameter(),
                alert.getOperator(),
                alert.getThresholdValue(),
                triggeredValue,
                LocalDateTime.now().toString()
        );

        message.setText(text);
        mailSender.send(message);
    }
}

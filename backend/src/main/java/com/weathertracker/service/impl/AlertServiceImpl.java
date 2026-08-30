package com.weathertracker.service.impl;

import com.weathertracker.dto.request.AlertRequest;
import com.weathertracker.dto.response.AlertResponse;
import com.weathertracker.entity.Alert;
import com.weathertracker.entity.User;
import com.weathertracker.repository.AlertRepository;
import com.weathertracker.repository.UserRepository;
import com.weathertracker.service.AlertService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AlertServiceImpl implements AlertService {

    private final AlertRepository alertRepository;
    private final UserRepository userRepository;

    @Override
    public AlertResponse createAlert(AlertRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Alert alert = Alert.builder()
                .user(user)
                .city(request.getCity())
                .parameter(request.getParameter().toUpperCase())
                .operator(request.getOperator().toUpperCase())
                .thresholdValue(request.getThresholdValue())
                .active(request.isActive())
                .build();

        alert = alertRepository.save(alert);
        return mapToResponse(alert);
    }

    @Override
    public List<AlertResponse> getUserAlerts(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return alertRepository.findByUserId(user.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public AlertResponse updateAlert(Long id, AlertRequest request, String userEmail) {
        Alert alert = getAlertIfOwned(id, userEmail);

        alert.setCity(request.getCity());
        alert.setParameter(request.getParameter().toUpperCase());
        alert.setOperator(request.getOperator().toUpperCase());
        alert.setThresholdValue(request.getThresholdValue());
        alert.setActive(request.isActive());

        alert = alertRepository.save(alert);
        return mapToResponse(alert);
    }

    @Override
    public void deleteAlert(Long id, String userEmail) {
        Alert alert = getAlertIfOwned(id, userEmail);
        alertRepository.delete(alert);
    }

    private Alert getAlertIfOwned(Long id, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Alert alert = alertRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Alert not found"));

        if (!alert.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized to access this alert");
        }
        return alert;
    }

    private AlertResponse mapToResponse(Alert alert) {
        return AlertResponse.builder()
                .id(alert.getId())
                .city(alert.getCity())
                .parameter(alert.getParameter())
                .operator(alert.getOperator())
                .thresholdValue(alert.getThresholdValue())
                .active(alert.isActive())
                .createdAt(alert.getCreatedAt())
                .build();
    }
}

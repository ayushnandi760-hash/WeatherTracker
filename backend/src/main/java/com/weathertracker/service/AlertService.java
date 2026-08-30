package com.weathertracker.service;

import com.weathertracker.dto.request.AlertRequest;
import com.weathertracker.dto.response.AlertResponse;

import java.util.List;

public interface AlertService {
    AlertResponse createAlert(AlertRequest request, String userEmail);
    List<AlertResponse> getUserAlerts(String userEmail);
    AlertResponse updateAlert(Long id, AlertRequest request, String userEmail);
    void deleteAlert(Long id, String userEmail);
}

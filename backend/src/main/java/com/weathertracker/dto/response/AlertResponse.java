package com.weathertracker.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AlertResponse {
    private Long id;
    private String city;
    private String parameter;
    private String operator;
    private Double thresholdValue;
    private boolean active;
    private LocalDateTime createdAt;
}

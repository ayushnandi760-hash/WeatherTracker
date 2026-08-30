package com.weathertracker.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AlertRequest {
    @NotBlank
    private String city;

    @NotBlank
    private String parameter;

    @NotBlank
    private String operator;

    @NotNull
    private Double thresholdValue;

    private boolean active = true;
}

package com.weathertracker.service;

import com.weathertracker.dto.request.LoginRequest;
import com.weathertracker.dto.request.RegisterRequest;
import com.weathertracker.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}

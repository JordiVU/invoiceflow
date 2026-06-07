package com.jordivu.adfinalproject.service;

import com.jordivu.adfinalproject.dto.LoginRequestDTO;
import com.jordivu.adfinalproject.dto.LoginResponseDTO;

public interface AuthService {

    LoginResponseDTO login(LoginRequestDTO request);

    LoginResponseDTO register(LoginRequestDTO request);
}
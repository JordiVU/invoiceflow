package com.jordivu.adfinalproject.controller;

import com.jordivu.adfinalproject.dto.LoginRequestDTO;
import com.jordivu.adfinalproject.dto.LoginResponseDTO;
import com.jordivu.adfinalproject.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody LoginRequestDTO request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register")
    public ResponseEntity<LoginResponseDTO> register(@RequestBody LoginRequestDTO request) {
        return ResponseEntity.ok(authService.register(request));
    }
}
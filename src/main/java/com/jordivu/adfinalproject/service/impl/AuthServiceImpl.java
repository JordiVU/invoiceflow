package com.jordivu.adfinalproject.service.impl;

import com.jordivu.adfinalproject.dto.LoginRequestDTO;
import com.jordivu.adfinalproject.dto.LoginResponseDTO;
import com.jordivu.adfinalproject.entity.*;
import com.jordivu.adfinalproject.repository.UsuarioRepository;
import com.jordivu.adfinalproject.security.JwtUtil;
import com.jordivu.adfinalproject.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UsuarioRepository usuarioRepository;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;

    @Override
    public LoginResponseDTO login(LoginRequestDTO request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );
        String token = jwtUtil.generateToken(request.username());
        return new LoginResponseDTO(token, request.username());
    }

    @Override
    public LoginResponseDTO register(LoginRequestDTO request) {
        if (usuarioRepository.findByUsername(request.username()).isPresent()) {
            throw new RuntimeException("El usuario ya existe: " + request.username());
        }

        Usuario usuario = Usuario.builder()
                .username(request.username())
                .password(passwordEncoder.encode(request.password()))
                .rol("USER")
                .build();

        usuarioRepository.save(usuario);

        String token = jwtUtil.generateToken(request.username());
        return new LoginResponseDTO(token, request.username());
    }
}
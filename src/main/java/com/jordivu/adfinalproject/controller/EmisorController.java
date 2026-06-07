package com.jordivu.adfinalproject.controller;

import com.jordivu.adfinalproject.entity.Emisor;
import com.jordivu.adfinalproject.repository.EmisorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emisores")
@RequiredArgsConstructor
public class EmisorController {

    private final EmisorRepository emisorRepository;

    @GetMapping
    public ResponseEntity<List<Emisor>> getAllEmisores() {
        return ResponseEntity.ok(emisorRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Emisor> getEmisorById(@PathVariable Long id) {
        return emisorRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
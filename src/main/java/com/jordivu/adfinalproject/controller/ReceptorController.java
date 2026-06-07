package com.jordivu.adfinalproject.controller;

import com.jordivu.adfinalproject.entity.Receptor;
import com.jordivu.adfinalproject.repository.ReceptorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/receptores")
@RequiredArgsConstructor
public class ReceptorController {

    private final ReceptorRepository receptorRepository;

    @GetMapping
    public ResponseEntity<List<Receptor>> getAllReceptores() {
        return ResponseEntity.ok(receptorRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Receptor> getReceptorById(@PathVariable Long id) {
        return receptorRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
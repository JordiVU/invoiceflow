package com.jordivu.adfinalproject.repository;

import com.jordivu.adfinalproject.entity.Emisor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmisorRepository extends JpaRepository<Emisor, Long> {

    Optional<Emisor> findByCif(String cif);
}
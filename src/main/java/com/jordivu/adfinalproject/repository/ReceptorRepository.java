package com.jordivu.adfinalproject.repository;

import com.jordivu.adfinalproject.entity.Receptor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ReceptorRepository extends JpaRepository<Receptor, Long> {

    Optional<Receptor> findByCif(String cif);
}
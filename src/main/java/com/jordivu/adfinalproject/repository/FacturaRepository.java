package com.jordivu.adfinalproject.repository;

import com.jordivu.adfinalproject.entity.Factura;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.time.LocalDate;

public interface FacturaRepository extends JpaRepository<Factura, Long> {

    Page<Factura> findAll(Pageable pageable);

    Page<Factura> findByEmisor_Cif(String cif, Pageable pageable);

    Page<Factura> findByReceptor_Cif(String cif, Pageable pageable);

    Page<Factura> findByFechaBetween(LocalDate desde, LocalDate hasta, Pageable pageable);

    Page<Factura> findByBaseImponibleBetween(BigDecimal min, BigDecimal max, Pageable pageable);
}
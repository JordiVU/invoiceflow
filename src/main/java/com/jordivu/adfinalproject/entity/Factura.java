package com.jordivu.adfinalproject.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "facturas")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Factura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String numeroFactura;

    @Column(nullable = false)
    private LocalDate fecha;

    @Column(nullable = false)
    private BigDecimal baseImponible;

    @Column(nullable = false)
    private BigDecimal iva;

    private BigDecimal retencion;

    private String rutaDocumento;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "emisor_id")
    private Emisor emisor;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "receptor_id")
    private Receptor receptor;
}
package com.jordivu.adfinalproject.dto;

import java.math.BigDecimal;

public record FacturaDTO(
        String cifEmisor,
        String nombreEmisor,
        String cifReceptor,
        String nombreReceptor,
        String numeroFactura,
        String fecha,
        BigDecimal baseImponible,
        BigDecimal iva,
        BigDecimal retencion
) {
}
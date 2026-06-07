package com.jordivu.adfinalproject.dto;

import java.math.BigDecimal;

public record FacturaResponseDTO(
        Long id,
        String numeroFactura,
        String fecha,
        BigDecimal baseImponible,
        BigDecimal iva,
        BigDecimal retencion,
        String nombreEmisor,
        String cifEmisor,
        String nombreReceptor,
        String cifReceptor,
        String rutaDocumento
) {
}
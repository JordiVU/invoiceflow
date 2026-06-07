package com.jordivu.adfinalproject.service;

import com.jordivu.adfinalproject.dto.FacturaResponseDTO;
import org.springframework.data.domain.Page;

import java.math.BigDecimal;
import java.time.LocalDate;

public interface FacturaService {

    Page<FacturaResponseDTO> getAllFacturas(int page, int size);

    FacturaResponseDTO getFacturaById(Long id);

    Page<FacturaResponseDTO> getFacturasByEmisor(String cif, int page, int size);

    Page<FacturaResponseDTO> getFacturasByReceptor(String cif, int page, int size);

    Page<FacturaResponseDTO> getFacturasByFecha(LocalDate desde, LocalDate hasta, int page, int size);

    Page<FacturaResponseDTO> getFacturasByImporte(BigDecimal min, BigDecimal max, int page, int size);

    void procesarDirectorio();

    void eliminarFactura(Long id);

    void procesarFichero(org.springframework.web.multipart.MultipartFile file) throws java.io.IOException;

    String getRutaDocumento(Long id);
}

package com.jordivu.adfinalproject.service.impl;

import com.jordivu.adfinalproject.dto.FacturaResponseDTO;
import com.jordivu.adfinalproject.entity.Factura;
import com.jordivu.adfinalproject.repository.FacturaRepository;
import com.jordivu.adfinalproject.service.FacturaService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class FacturaServiceImpl implements FacturaService {

    private final FacturaRepository facturaRepository;
    private final FacturaProcessorServiceImpl facturaProcessorService;

    @Value("${app.facturas.input-dir}")
    private String inputDir;

    @Override
    public Page<FacturaResponseDTO> getAllFacturas(int page, int size) {
        return facturaRepository.findAll(PageRequest.of(page, size)).map(this::toDTO);
    }

    @Override
    public FacturaResponseDTO getFacturaById(Long id) {
        return facturaRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Factura no encontrada con id: " + id));
    }

    @Override
    public Page<FacturaResponseDTO> getFacturasByEmisor(String cif, int page, int size) {
        return facturaRepository.findByEmisor_Cif(cif, PageRequest.of(page, size)).map(this::toDTO);
    }

    @Override
    public Page<FacturaResponseDTO> getFacturasByReceptor(String cif, int page, int size) {
        return facturaRepository.findByReceptor_Cif(cif, PageRequest.of(page, size)).map(this::toDTO);
    }

    @Override
    public Page<FacturaResponseDTO> getFacturasByFecha(LocalDate desde, LocalDate hasta, int page, int size) {
        return facturaRepository.findByFechaBetween(desde, hasta, PageRequest.of(page, size)).map(this::toDTO);
    }

    @Override
    public Page<FacturaResponseDTO> getFacturasByImporte(BigDecimal min, BigDecimal max, int page, int size) {
        return facturaRepository.findByBaseImponibleBetween(min, max, PageRequest.of(page, size)).map(this::toDTO);
    }

    @Override
    public void procesarDirectorio() {
        facturaProcessorService.procesarDirectorio();
    }

    @Override
    public void eliminarFactura(Long id) {
        Factura factura = facturaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Factura no encontrada con id: " + id));
        String ruta = factura.getRutaDocumento();
        if (ruta != null && !ruta.isBlank()) {
            Path path = Paths.get(ruta);
            try {
                Files.deleteIfExists(path);
            } catch (IOException e) {
                // El fichero no se puede eliminar, pero continuamos borrando el registro
            }
        }
        facturaRepository.deleteById(id);
    }

    @Override
    public void procesarFichero(MultipartFile file) throws IOException {
        Path destino = Paths.get(inputDir, file.getOriginalFilename());
        Files.copy(file.getInputStream(), destino, StandardCopyOption.REPLACE_EXISTING);
        facturaProcessorService.procesarFichero(destino.toFile());
    }

    @Override
    public String getRutaDocumento(Long id) {
        return facturaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Factura no encontrada con id: " + id))
                .getRutaDocumento();
    }

    private FacturaResponseDTO toDTO(Factura factura) {
        return new FacturaResponseDTO(
                factura.getId(),
                factura.getNumeroFactura(),
                factura.getFecha() != null ? factura.getFecha().toString() : null,
                factura.getBaseImponible(),
                factura.getIva(),
                factura.getRetencion(),
                factura.getEmisor() != null ? factura.getEmisor().getNombre() : null,
                factura.getEmisor() != null ? factura.getEmisor().getCif() : null,
                factura.getReceptor() != null ? factura.getReceptor().getNombre() : null,
                factura.getReceptor() != null ? factura.getReceptor().getCif() : null,
                factura.getRutaDocumento()
        );
    }
}

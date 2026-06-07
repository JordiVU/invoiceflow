package com.jordivu.adfinalproject.controller;

import com.jordivu.adfinalproject.dto.FacturaResponseDTO;
import com.jordivu.adfinalproject.service.FacturaService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.FileInputStream;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api/facturas")
@RequiredArgsConstructor
public class FacturaController {

    private final FacturaService facturaService;

    @GetMapping
    public ResponseEntity<Page<FacturaResponseDTO>> getAllFacturas(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(facturaService.getAllFacturas(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FacturaResponseDTO> getFacturaById(@PathVariable Long id) {
        return ResponseEntity.ok(facturaService.getFacturaById(id));
    }

    @GetMapping("/emisor/{cif}")
    public ResponseEntity<Page<FacturaResponseDTO>> getByEmisor(
            @PathVariable String cif,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(facturaService.getFacturasByEmisor(cif, page, size));
    }

    @GetMapping("/receptor/{cif}")
    public ResponseEntity<Page<FacturaResponseDTO>> getByReceptor(
            @PathVariable String cif,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(facturaService.getFacturasByReceptor(cif, page, size));
    }

    @GetMapping("/fecha")
    public ResponseEntity<Page<FacturaResponseDTO>> getByFecha(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate desde,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate hasta,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(facturaService.getFacturasByFecha(desde, hasta, page, size));
    }

    @GetMapping("/importe")
    public ResponseEntity<Page<FacturaResponseDTO>> getByImporte(
            @RequestParam BigDecimal min,
            @RequestParam BigDecimal max,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(facturaService.getFacturasByImporte(min, max, page, size));
    }

    @PostMapping("/procesar")
    public ResponseEntity<String> procesarDirectorio() {
        facturaService.procesarDirectorio();
        return ResponseEntity.ok("Procesamiento completado");
    }

    @PostMapping("/upload")
    public ResponseEntity<String> uploadFactura(@RequestParam("file") MultipartFile file) throws IOException {
        facturaService.procesarFichero(file);
        return ResponseEntity.ok("Factura procesada correctamente");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarFactura(@PathVariable Long id) {
        facturaService.eliminarFactura(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/documento")
    public ResponseEntity<Resource> getDocumento(@PathVariable Long id) throws IOException {
        String rutaDocumento = facturaService.getRutaDocumento(id);

        if (rutaDocumento == null || rutaDocumento.isBlank()) {
            return ResponseEntity.notFound().build();
        }

        Path path = Paths.get(rutaDocumento);
        if (!Files.exists(path)) {
            return ResponseEntity.notFound().build();
        }

        String nombreFichero = path.getFileName().toString();
        String extension = nombreFichero.contains(".")
                ? nombreFichero.substring(nombreFichero.lastIndexOf('.') + 1).toLowerCase()
                : "";

        Map<String, String> mimeTypes = Map.of(
                "pdf",  "application/pdf",
                "jpg",  "image/jpeg",
                "jpeg", "image/jpeg",
                "png",  "image/png",
                "docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        );
        String contentType = mimeTypes.getOrDefault(extension, "application/octet-stream");

        InputStreamResource resource = new InputStreamResource(new FileInputStream(path.toFile()));

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .contentLength(Files.size(path))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + nombreFichero + "\"")
                .body(resource);
    }
}
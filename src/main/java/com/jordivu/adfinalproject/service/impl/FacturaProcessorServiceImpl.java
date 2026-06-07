package com.jordivu.adfinalproject.service.impl;

import com.jordivu.adfinalproject.ai.FacturaDataParser;
import com.jordivu.adfinalproject.ai.GeminiService;
import com.jordivu.adfinalproject.dto.FacturaDTO;
import com.jordivu.adfinalproject.entity.Emisor;
import com.jordivu.adfinalproject.entity.Factura;
import com.jordivu.adfinalproject.entity.Receptor;
import com.jordivu.adfinalproject.ocr.DocumentProcessor;
import com.jordivu.adfinalproject.repository.EmisorRepository;
import com.jordivu.adfinalproject.repository.FacturaRepository;
import com.jordivu.adfinalproject.repository.ReceptorRepository;
import com.jordivu.adfinalproject.storage.FileArchiver;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Set;

@Slf4j
@Service
@RequiredArgsConstructor
public class FacturaProcessorServiceImpl {

    private static final Set<String> EXTENSIONES_SOPORTADAS =
            Set.of("pdf", "docx", "jpg", "jpeg", "png");

    @Value("${app.facturas.input-dir}")
    private String inputDir;

    private final DocumentProcessor documentProcessor;
    private final GeminiService geminiService;
    private final FacturaDataParser facturaDataParser;
    private final EmisorRepository emisorRepository;
    private final ReceptorRepository receptorRepository;
    private final FacturaRepository facturaRepository;
    private final FileArchiver fileArchiver;

    public void procesarDirectorio() {
        File directorio = new File(inputDir);
        File[] ficheros = directorio.listFiles(file ->
                file.isFile() && EXTENSIONES_SOPORTADAS.contains(getExtension(file.getName()))
        );
        if (ficheros == null || ficheros.length == 0) return;
        Arrays.stream(ficheros).forEach(this::procesarFichero);
    }

    @Transactional
    public void procesarFichero(File file) {
        String texto = documentProcessor.extractText(file);
        String jsonRespuesta = geminiService.extractFacturaData(texto);
        FacturaDTO dto = facturaDataParser.parse(jsonRespuesta);

        String cifEmisor      = (dto.cifEmisor()      == null || dto.cifEmisor().isBlank())      ? "SIN-CIF-EMISOR"                          : dto.cifEmisor();
        String nombreEmisor   = (dto.nombreEmisor()   == null || dto.nombreEmisor().isBlank())   ? "Emisor desconocido"                       : dto.nombreEmisor();
        String cifReceptor    = (dto.cifReceptor()    == null || dto.cifReceptor().isBlank())    ? "SIN-CIF-RECEPTOR"                         : dto.cifReceptor();
        String nombreReceptor = (dto.nombreReceptor() == null || dto.nombreReceptor().isBlank()) ? "Receptor desconocido"                     : dto.nombreReceptor();
        String numeroFactura  = (dto.numeroFactura()  == null || dto.numeroFactura().isBlank())  ? "FAC-" + System.currentTimeMillis()        : dto.numeroFactura();

        Emisor emisor = emisorRepository.findByCif(cifEmisor)
                .orElseGet(() -> emisorRepository.save(
                        Emisor.builder()
                                .cif(cifEmisor)
                                .nombre(nombreEmisor)
                                .build()
                ));

        Receptor receptor = receptorRepository.findByCif(cifReceptor)
                .orElseGet(() -> receptorRepository.save(
                        Receptor.builder()
                                .cif(cifReceptor)
                                .nombre(nombreReceptor)
                                .build()
                ));

        Factura factura = facturaRepository.save(
                Factura.builder()
                        .numeroFactura(numeroFactura)
                        .fecha(LocalDate.parse(dto.fecha()))
                        .baseImponible(dto.baseImponible())
                        .iva(dto.iva())
                        .retencion(dto.retencion())
                        .emisor(emisor)
                        .receptor(receptor)
                        .build()
        );

        String rutaFinal = fileArchiver.archivarFactura(
                file,
                cifReceptor,
                cifEmisor,
                numeroFactura
        );

        factura.setRutaDocumento(rutaFinal);
        facturaRepository.save(factura);
    }

    private String getExtension(String filename) {
        int dotIndex = filename.lastIndexOf('.');
        if (dotIndex < 0) return "";
        return filename.substring(dotIndex + 1).toLowerCase();
    }
}
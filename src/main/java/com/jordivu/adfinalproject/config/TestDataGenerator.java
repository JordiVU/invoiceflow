package com.jordivu.adfinalproject.config;

import jakarta.annotation.PostConstruct;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.apache.pdfbox.pdmodel.font.Standard14Fonts;
import org.springframework.beans.factory.annotation.Value;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;

public class TestDataGenerator {

    @Value("${app.facturas.input-dir}")
    private String inputDir;

    private static final String[] LINEAS = {
            "FACTURA",
            "Numero de factura: FAC-2024-002",
            "Fecha: 2024-03-15",
            "EMISOR:",
            "Nombre: Empresa Tecnologia SL",
            "CIF: B12345678",
            "RECEPTOR:",
            "Nombre: Cliente Ejemplo SA",
            "CIF: A87654321",
            "Base imponible: 1000.00",
            "IVA: 21",
            "Retencion: 15"
    };

    @PostConstruct
    public void generarFacturaPrueba() {
        File destino = new File(inputDir, "factura-test.pdf");
        if (destino.exists()) return;

        try {
            Files.createDirectories(Paths.get(inputDir));
        } catch (IOException e) {
            throw new RuntimeException("No se pudo crear el directorio: " + inputDir, e);
        }

        PDType1Font fuente = new PDType1Font(Standard14Fonts.FontName.HELVETICA);

        try (PDDocument document = new PDDocument()) {
            PDPage page = new PDPage();
            document.addPage(page);

            try (PDPageContentStream content = new PDPageContentStream(document, page)) {
                content.beginText();
                content.setFont(fuente, 12);
                content.newLineAtOffset(50, 750);
                content.setLeading(20f);

                for (String linea : LINEAS) {
                    content.showText(linea);
                    content.newLine();
                }

                content.endText();
            }

            document.save(destino);
        } catch (IOException e) {
            throw new RuntimeException("Error al generar el PDF de prueba", e);
        }
    }
}
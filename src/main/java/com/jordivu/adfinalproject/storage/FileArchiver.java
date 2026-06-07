package com.jordivu.adfinalproject.storage;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

@Service
public class FileArchiver {

    @Value("${app.facturas.output-dir}")
    private String outputDir;

    public String archivarFactura(File file, String cifReceptor, String cifEmisor, String numeroFactura) {
        Path destDir = Paths.get(outputDir,
                "RECEPTOR_" + cifReceptor,
                "EMISOR_" + cifEmisor);
        try {
            Files.createDirectories(destDir);
            Path destFile = destDir.resolve(file.getName());
            Files.move(file.toPath(), destFile, StandardCopyOption.REPLACE_EXISTING);
            return destFile.toString();
        } catch (IOException e) {
            throw new RuntimeException("Error al archivar la factura: " + numeroFactura, e);
        }
    }
}
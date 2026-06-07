package com.jordivu.adfinalproject.ocr;

import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;

@Service
public class OcrService {

    @Value("${app.tesseract.datapath}")
    private String datapath;

    @Value("${app.tesseract.language}")
    private String language;

    public String extractText(File imageFile) {
        Tesseract tesseract = new Tesseract();
        tesseract.setDatapath(datapath);
        tesseract.setLanguage(language);
        try {
            return tesseract.doOCR(imageFile);
        } catch (TesseractException e) {
            throw new RuntimeException("Error al procesar OCR en el fichero: " + imageFile.getName(), e);
        }
    }
}
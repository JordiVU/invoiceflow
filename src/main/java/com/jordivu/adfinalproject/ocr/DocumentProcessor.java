package com.jordivu.adfinalproject.ocr;

import lombok.RequiredArgsConstructor;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.nio.file.Files;

@Service
@RequiredArgsConstructor
public class DocumentProcessor {

    private final OcrService ocrService;

    public String extractText(File file) {
        String extension = getExtension(file.getName());
        return switch (extension) {
            case "pdf" -> extractFromPdf(file);
            case "docx" -> extractFromDocx(file);
            case "jpg", "jpeg", "png" -> ocrService.extractText(file);
            default -> throw new RuntimeException("Formato no soportado: " + extension);
        };
    }

    private String extractFromPdf(File file) {
        try (PDDocument document = Loader.loadPDF(file)) {
            String text = new PDFTextStripper().getText(document);
            if (text.trim().length() < 50) {
                PDFRenderer renderer = new PDFRenderer(document);
                BufferedImage image = renderer.renderImageWithDPI(0, 300);
                File tempImage = Files.createTempFile("ocr_page_", ".png").toFile();
                ImageIO.write(image, "png", tempImage);
                try {
                    return ocrService.extractText(tempImage);
                } finally {
                    tempImage.delete();
                }
            }
            return text;
        } catch (IOException e) {
            throw new RuntimeException("Error al procesar el PDF: " + file.getName(), e);
        }
    }

    private String extractFromDocx(File file) {
        try (XWPFDocument document = new XWPFDocument(new FileInputStream(file))) {
            StringBuilder sb = new StringBuilder();
            for (XWPFParagraph paragraph : document.getParagraphs()) {
                sb.append(paragraph.getText()).append("\n");
            }
            return sb.toString();
        } catch (IOException e) {
            throw new RuntimeException("Error al procesar el DOCX: " + file.getName(), e);
        }
    }

    private String getExtension(String filename) {
        int dotIndex = filename.lastIndexOf('.');
        if (dotIndex < 0) return "";
        return filename.substring(dotIndex + 1).toLowerCase();
    }
}
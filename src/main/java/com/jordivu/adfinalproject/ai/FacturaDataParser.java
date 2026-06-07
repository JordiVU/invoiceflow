package com.jordivu.adfinalproject.ai;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.jordivu.adfinalproject.dto.FacturaDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class FacturaDataParser {

    private final ObjectMapper objectMapper;

    public FacturaDTO parse(String jsonString) {
        String cleaned = jsonString
                .replaceAll("(?s)```json\\s*", "")
                .replaceAll("(?s)```\\s*", "")
                .trim();
        try {
            return objectMapper.readValue(cleaned, FacturaDTO.class);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear la respuesta de Gemini: " + cleaned, e);
        }
    }
}
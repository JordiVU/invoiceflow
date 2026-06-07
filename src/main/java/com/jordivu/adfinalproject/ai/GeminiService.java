package com.jordivu.adfinalproject.ai;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class GeminiService {

    private static final String MISTRAL_URL = "https://api.mistral.ai/v1/chat/completions";

    @Value("${app.gemini.api-key}")
    private String apiKey;

    private final RestTemplate restTemplate;

    public String extractFacturaData(String textoFactura) {
        String prompt = """
                Eres un extractor de datos de facturas. Extrae los datos del siguiente texto y devuelve ÚNICAMENTE un objeto JSON válido, sin explicaciones, sin markdown, sin bloques de código.
                El JSON debe tener EXACTAMENTE estas claves:
                - cifEmisor: CIF o NIF del emisor
                - nombreEmisor: nombre o razón social del emisor
                - cifReceptor: CIF o NIF del receptor
                - nombreReceptor: nombre o razón social del receptor
                - numeroFactura: número de factura
                - fecha: fecha en formato yyyy-MM-dd
                - baseImponible: importe base como número decimal
                - iva: porcentaje de IVA como número decimal
                - retencion: porcentaje de retención como número decimal o 0 si no hay

                Texto de la factura:
                """ + textoFactura;

        Map<String, Object> body = Map.of(
                "model", "mistral-small-latest",
                "messages", List.of(
                        Map.of("role", "user", "content", prompt)
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        @SuppressWarnings("unchecked")
        Map<String, Object> response = restTemplate.exchange(
                MISTRAL_URL,
                HttpMethod.POST,
                request,
                Map.class
        ).getBody();

        @SuppressWarnings("unchecked")
        List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");

        @SuppressWarnings("unchecked")
        Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");

        return (String) message.get("content");
    }
}
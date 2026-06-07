# InvoiceFlow — Plataforma Inteligente de Gestión de Facturas

Aplicación empresarial completa para procesamiento automático de facturas mediante OCR e Inteligencia Artificial, con API REST segura, paginación y frontend web moderno.

---

## Requisitos previos

| Herramienta | Versión mínima |
|---|---|
| Java | 21 |
| Maven | 3.9+ |
| PostgreSQL | 17 |
| Node.js | 18+ |
| Angular CLI | 21 |
| Tesseract OCR | 5.x |

---

## Instalación de Tesseract OCR (Windows)

1. Descarga el instalador desde https://github.com/UB-Mannheim/tesseract/wiki
2. Durante la instalación marca el idioma **español (spa)**
3. Añade `C:\Program Files\Tesseract-OCR` al PATH del sistema
4. Crea la variable de entorno `TESSDATA_PREFIX` con valor `C:\Program Files\Tesseract-OCR\tessdata`

Verifica la instalación:
```bash
tesseract --version
```

---

## Configuración de la base de datos

1. Abre pgAdmin y crea una base de datos llamada `adfinalproject`
2. El esquema se crea automáticamente al arrancar la aplicación (Hibernate DDL auto)

---

## Configuración del backend

Edita `src/main/resources/application.properties`:

```properties
# Base de datos
spring.datasource.url=jdbc:postgresql://localhost:5432/adfinalproject
spring.datasource.username=TU_USUARIO
spring.datasource.password=TU_PASSWORD

# JWT
jwt.secret=claveSuperSecretaParaJWTQueDebeSerLargaMinimo256bits123456
jwt.expiration=86400000

# IA (Mistral)
app.gemini.api-key=TU_API_KEY_MISTRAL
app.gemini.url=https://api.mistral.ai/v1/chat/completions

# Tesseract
app.tesseract.datapath=C:/Program Files/Tesseract-OCR/tessdata
app.tesseract.language=spa

# Directorios de facturas
app.facturas.input-dir=C:/facturas/pendientes
app.facturas.output-dir=C:/facturas/archivo

# Subida de ficheros
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB
```

Crea los directorios de facturas:
```bash
mkdir C:\facturas\pendientes
mkdir C:\facturas\archivo
```

Obtén tu API key gratuita de Mistral en: https://console.mistral.ai

---

## Ejecución del backend

```bash
cd adfinalproject
mvn spring-boot:run
```

El servidor arranca en `http://localhost:8080`

---

## Configuración y ejecución del frontend

```bash
cd frontend
npm install
ng serve
```

La aplicación web estará disponible en `http://localhost:4200`

---

## Primer uso

1. Abre `http://localhost:4200` en el navegador
2. Regístrate con usuario y contraseña
3. Para procesar facturas en lote: coloca ficheros (PDF, DOCX, JPG, PNG) en `C:/facturas/pendientes` y pulsa **Procesar directorio**
4. Para subir una factura individual: pulsa **Subir factura** y selecciona el fichero mediante el modal drag & drop
5. Las facturas procesadas se archivan automáticamente en `C:/facturas/archivo`

---

## Funcionalidades principales

- Procesamiento automático de facturas en PDF, DOCX, JPG y PNG
- OCR automático para documentos escaneados o imágenes
- Extracción de datos mediante Inteligencia Artificial (Mistral AI)
- Archivado automático con estructura jerárquica por receptor y emisor
- API REST segura con autenticación JWT
- Paginación en todos los endpoints de listado (10 elementos por página)
- Filtros por fecha, emisor, receptor e importe
- Subida manual de facturas mediante modal drag & drop
- Visualización y descarga de documentos originales
- Eliminación de facturas con borrado del fichero físico

---

## Endpoints principales

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /api/auth/register | Registro de usuario |
| POST | /api/auth/login | Login, devuelve token JWT |
| GET | /api/facturas?page=0&size=10 | Listar facturas paginadas |
| GET | /api/facturas/{id} | Obtener factura por ID |
| GET | /api/facturas/{id}/documento | Visualizar/descargar documento |
| POST | /api/facturas/procesar | Procesar directorio de entrada |
| POST | /api/facturas/upload | Subir y procesar factura manual |
| DELETE | /api/facturas/{id} | Eliminar factura |
| GET | /api/emisores | Listar emisores |
| GET | /api/receptores | Listar receptores |

---

## Estructura del proyecto

```
adFinalProject/
├── adfinalproject/          # Backend Spring Boot
│   ├── src/main/java/com/jordivu/adfinalproject/
│   │   ├── ai/              # Integración Mistral IA
│   │   ├── config/          # Configuración Spring
│   │   ├── controller/      # Endpoints REST
│   │   ├── dto/             # Objetos de transferencia
│   │   ├── entity/          # Entidades JPA
│   │   ├── ocr/             # Procesamiento de documentos y OCR
│   │   ├── repository/      # Repositorios JPA con paginación
│   │   ├── security/        # JWT y Spring Security
│   │   ├── service/         # Lógica de negocio
│   │   └── storage/         # Archivado de ficheros
│   └── src/main/resources/
│       └── application.properties
└── frontend/                # Frontend Angular
    └── src/app/
        ├── core/            # Servicios e interceptores
        └── features/        # Componentes por funcionalidad
```

---

## Tecnologías utilizadas

**Backend:** Java 21, Spring Boot 3.5, Spring Security, JWT, Hibernate, PostgreSQL, Apache PDFBox, Apache POI, Tesseract OCR, Mistral AI

**Frontend:** Angular 21, Tailwind CSS 3, Angular Material

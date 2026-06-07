CREATE TABLE IF NOT EXISTS usuarios (
    id       BIGSERIAL    PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol      VARCHAR(50)  NOT NULL
);

CREATE TABLE IF NOT EXISTS emisores (
    id     BIGSERIAL    PRIMARY KEY,
    cif    VARCHAR(20)  NOT NULL UNIQUE,
    nombre VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS receptores (
    id     BIGSERIAL    PRIMARY KEY,
    cif    VARCHAR(20)  NOT NULL UNIQUE,
    nombre VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS facturas (
    id               BIGSERIAL      PRIMARY KEY,
    numero_factura   VARCHAR(100)   NOT NULL,
    fecha            DATE           NOT NULL,
    base_imponible   NUMERIC(15, 2) NOT NULL,
    iva              NUMERIC(5, 2)  NOT NULL,
    retencion        NUMERIC(5, 2),
    ruta_documento   VARCHAR(500),
    emisor_id        BIGINT REFERENCES emisores(id),
    receptor_id      BIGINT REFERENCES receptores(id)
);
package com.jordivu.adfinalproject.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "emisores")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Emisor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String cif;

    @Column(nullable = false)
    private String nombre;
}
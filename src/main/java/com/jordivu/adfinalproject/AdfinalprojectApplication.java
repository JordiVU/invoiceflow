package com.jordivu.adfinalproject;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.web.config.EnableSpringDataWebSupport;

@SpringBootApplication
@EnableSpringDataWebSupport(pageSerializationMode = EnableSpringDataWebSupport.PageSerializationMode.VIA_DTO)
public class AdfinalprojectApplication {

	public static void main(String[] args) {
		SpringApplication.run(AdfinalprojectApplication.class, args);
	}

}

package com.unipi.cinemahub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class CinematicApplication {

	public static void main(String[] args) {
		SpringApplication.run(CinematicApplication.class, args);
	}

}

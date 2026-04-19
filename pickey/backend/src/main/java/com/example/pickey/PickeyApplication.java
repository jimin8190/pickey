package com.example.pickey;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class PickeyApplication {

	public static void main(String[] args) {
		SpringApplication.run(PickeyApplication.class, args);
	}

}

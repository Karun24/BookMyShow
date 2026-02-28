package com.bms.bms_backend;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.util.Base64;

@SpringBootApplication
public class BmsBackendApplication {

	public static void main(String[] args) {

//		System.out.println(
//				Base64.getEncoder().encodeToString(
//						Keys.secretKeyFor(SignatureAlgorithm.HS256).getEncoded()
//				)
//		);

		SpringApplication.run(BmsBackendApplication.class, args);
	}

}

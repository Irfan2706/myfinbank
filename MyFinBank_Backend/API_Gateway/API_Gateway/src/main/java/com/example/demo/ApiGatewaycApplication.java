package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient   // ✅ ADD THIS
public class ApiGatewaycApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewaycApplication.class, args);
        System.out.println("API-GATEWAY Running:");
    }
}
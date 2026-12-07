
package com.hospital.hospital_management.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.hospital.hospital_management.entity.UserAccount;
import com.hospital.hospital_management.repository.UserAccountRepository;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner createAdmin(
            UserAccountRepository repository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            if (!repository.existsByUsername("admin")) {

                UserAccount admin = new UserAccount();
                admin.setUsername("admin");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole("ADMIN");

                repository.save(admin);

                System.out.println("Admin account created successfully!");
            }
        };
    }
}

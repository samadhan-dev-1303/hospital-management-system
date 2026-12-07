
package com.hospital.hospital_management.config;

import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http)
            throws Exception {

        http
            .authorizeHttpRequests(auth -> auth

            		.requestMatchers("/api/auth/register").permitAll()
            		.requestMatchers("/api/auth/**").authenticated()

             // USER and ADMIN can access own profile endpoint
                .requestMatchers("/api/patients/me")
                .hasAnyRole("ADMIN", "USER")

                // All other patient APIs are ADMIN only
                .requestMatchers("/api/patients/**")
                .hasRole("ADMIN")

                // Doctors: ADMIN and USER can view
                .requestMatchers(HttpMethod.GET, "/api/doctors/**")
                .hasAnyRole("ADMIN", "USER")

                // Doctors: Only ADMIN can modify
                .requestMatchers("/api/doctors/**")
                .hasRole("ADMIN")

                // Appointments: ADMIN and USER can view
                .requestMatchers(HttpMethod.GET, "/api/appointments/**")
                .hasAnyRole("ADMIN", "USER")

                // Appointments: ADMIN and USER can book
                .requestMatchers(HttpMethod.POST, "/api/appointments/**")
                .hasAnyRole("ADMIN", "USER")
                
             // ADMIN and USER can cancel appointments
                .requestMatchers(HttpMethod.DELETE, "/api/appointments/**")
                .hasAnyRole("ADMIN", "USER")

                // Other appointment modifications: ADMIN only
                .requestMatchers("/api/appointments/**")
                .hasRole("ADMIN")

                .anyRequest().authenticated()
            )
            .httpBasic(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable());

        return http.build();
    }

@Bean
public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}
@Bean
public org.springframework.security.authentication.AuthenticationManager authenticationManager(
        org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration config)
        throws Exception {
    return config.getAuthenticationManager();
}

}

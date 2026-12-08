package com.Yash.ticketease.config;

import com.Yash.ticketease.filters.FirebaseAuthenticationFilter;
import com.Yash.ticketease.filters.UserProvisioningFilter;
import jakarta.servlet.DispatcherType;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(
            HttpSecurity http,
            FirebaseAuthenticationFilter firebaseAuthenticationFilter,
            UserProvisioningFilter userProvisioningFilter) throws Exception {

        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(authorize -> authorize
                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Admin: user and role management
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")

                // Public event browsing
                .requestMatchers(HttpMethod.GET, "/api/v1/published-events/**").permitAll()

                // Attendee: purchase tickets
                .requestMatchers(HttpMethod.POST,
                    "/api/v1/events/*/ticket-types/*/tickets").hasRole("ATTENDEE")

                // Attendee: own tickets
                .requestMatchers("/api/v1/tickets/**").hasRole("ATTENDEE")

                // Staff: ticket validation
                .requestMatchers("/api/v1/ticket-validations/**").hasRole("STAFF")

                // Organizer: event management
                .requestMatchers("/api/v1/events/**").hasRole("ORGANIZER")

                // Current user profile
                .requestMatchers("/api/v1/users/me").authenticated()

                .anyRequest().authenticated())
            .addFilterBefore(
                firebaseAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class)
            .addFilterAfter(
                userProvisioningFilter,
                FirebaseAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("https://ticket-ease-alpha.vercel.app")
        );
        configuration.setAllowedMethods(
            List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
        );
        configuration.setAllowedHeaders(
            List.of("Authorization", "Content-Type")
        );
        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public FilterRegistrationBean<FirebaseAuthenticationFilter>
            firebaseFilterRegistration(FirebaseAuthenticationFilter filter) {
        FilterRegistrationBean<FirebaseAuthenticationFilter> registration =
                new FilterRegistrationBean<>(filter);
        registration.setEnabled(false);
        return registration;
    }

    @Bean
    public FilterRegistrationBean<UserProvisioningFilter>
            provisioningFilterRegistration(UserProvisioningFilter filter) {
        FilterRegistrationBean<UserProvisioningFilter> registration =
                new FilterRegistrationBean<>(filter);
        registration.setEnabled(false);
        return registration;
    }
}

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

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(
            HttpSecurity http,
            FirebaseAuthenticationFilter firebaseAuthenticationFilter,
            UserProvisioningFilter userProvisioningFilter) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(authorize -> authorize
                .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/published-events/**").permitAll()
                .requestMatchers("/api/v1/events/**").authenticated()
                .requestMatchers("/api/v1/ticket-validations").hasRole("STAFF")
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
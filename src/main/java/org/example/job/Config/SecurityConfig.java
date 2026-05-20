package org.example.job.Config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// import org.springframework.security.config.annotation.web.configurers.AuthorizeHttpRequestsConfigurer;
// import org.springframework.security.config.annotation.web.configurers.CsrfConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.Customizer;
import jakarta.servlet.http.HttpServletResponse;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Autowired
    private UserDetailsService userDetailsService;

    @Bean
    public AuthenticationProvider authenticationProvider(PasswordEncoder passwordEncoder) {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder);
        provider.setHideUserNotFoundExceptions(false);
        return provider;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.csrf(csrf -> csrf.disable());
        http.cors(Customizer.withDefaults());
        http.authorizeHttpRequests(request -> request
                .requestMatchers("/register", "/jobPosts/**", "/jobPost/**", "/load").permitAll()
                .anyRequest().authenticated());
        http.httpBasic(basic -> basic.authenticationEntryPoint((request, response, ex) -> {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            response.getWriter().write("{\"message\":\"" + resolveAuthMessage(ex) + "\"}");
        }));
        http.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));
        // Customizer<CsrfConfigurer<HttpSecurity>> custCsrf = new
        // Customizer<CsrfConfigurer<HttpSecurity>>() {
        // @Override
        // public void customize(CsrfConfigurer<HttpSecurity>
        // httpSecurityCsrfConfigurer) {

        // httpSecurityCsrfConfigurer.disable();
        // }
        // };
        // http.csrf(custCsrf);
        // Customizer<AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry>
        // custHttp = new
        // Customizer<AuthorizeHttpRequestsConfigurer<org.springframework.security.config.annotation.web.builders.HttpSecurity>.AuthorizationManagerRequestMatcherRegistry>()
        // {
        // @Override
        // public void customize(
        // AuthorizeHttpRequestsConfigurer<HttpSecurity>.AuthorizationManagerRequestMatcherRegistry
        // authorizationManagerRequestMatcherRegistry) {
        // authorizationManagerRequestMatcherRegistry.anyRequest().authenticated();

        // }
        // };

        // http.authorizeHttpRequests(custHttp);
        // // http.csrf(customizer->customizer.disable());
        // // http.authorizeHttpRequests(request->request.anyRequest().authenticated());
        // http.httpBasic(Customizer.withDefaults());
        // http.sessionManagement(session ->
        // session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    private String resolveAuthMessage(AuthenticationException ex) {
        if (ex instanceof UsernameNotFoundException) {
            return "User does not exist";
        }

        if (ex.getCause() instanceof UsernameNotFoundException) {
            return "User does not exist";
        }

        return "Invalid username or password";
    }
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    // @Bean
    // public UserDetailsService userDetailsService() {
    // UserDetails user = User.withDefaultPasswordEncoder().
    // username("manoj").password("1234")
    // .roles("USER").build();
    // UserDetails user1 = User.withDefaultPasswordEncoder()
    // .username("manojj").password("12jj34").roles("ADMIN").build();
    // return new InMemoryUserDetailsManager(user, user1);
    //
    // }

}

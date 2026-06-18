package com.example.demo.filter;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.GenericFilterBean;

import com.example.demo.util.JwtUtil;

import java.io.IOException;

@Component
public class JwtFilter extends GenericFilterBean {

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String path = req.getRequestURI();

        // ✅ 1. Allow actuator
        if (path.startsWith("/actuator")) {
            chain.doFilter(request, response);
            return;
        }

        // ✅ 2. Allow auth endpoints
        if (path.contains("/auth/login") || path.contains("/auth/register")) {
            chain.doFilter(request, response);
            return;
        }

        String authHeader = req.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            String token = authHeader.substring(7);

            try {
                String role = jwtUtil.extractRole(token);

                System.out.println("Role: " + role);

                // ✅ USER
                if (path.startsWith("/loan") && !"USER".equals(role)) {
                    res.sendError(HttpServletResponse.SC_FORBIDDEN, "User only");
                    return;
                }

                // ✅ OFFICER
                if (path.startsWith("/officer") && !"LOAN_OFFICER".equals(role)) {
                    res.sendError(HttpServletResponse.SC_FORBIDDEN, "Officer only");
                    return;
                }

                // ✅ ADMIN
                if (path.startsWith("/admin") && !"ADMIN".equals(role)) {
                    res.sendError(HttpServletResponse.SC_FORBIDDEN, "Admin only");
                    return;
                }

                chain.doFilter(request, response);

            } catch (Exception e) {
                res.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid Token");
            }

        } else {
            res.sendError(HttpServletResponse.SC_FORBIDDEN, "Token Missing");
        }
    }
}
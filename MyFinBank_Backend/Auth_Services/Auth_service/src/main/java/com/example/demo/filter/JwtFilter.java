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

        // ✅ 1. Allow actuator (VERY IMPORTANT ✅)
        if (path.startsWith("/actuator")) {
            chain.doFilter(request, response);
            return;
        }

        // ✅ 2. Allow login/register
        if (path.contains("/auth/login") || path.contains("/auth/register")) {
            chain.doFilter(request, response);
            return;
        }

        String authHeader = req.getHeader("Authorization");

        // ✅ 3. Check token
        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            String token = authHeader.substring(7);

            try {
                String email = jwtUtil.extractEmail(token);
                String role = jwtUtil.extractRole(token);

                System.out.println("User: " + email + " Role: " + role);

                // ✅ USER
                if ((path.contains("/loan/apply") || path.contains("/loan/status"))
                        && !"USER".equals(role)) {
                    res.sendError(HttpServletResponse.SC_FORBIDDEN, "User only");
                    return;
                }

                // ✅ OFFICER + ADMIN
                if (path.contains("/loan/all") &&
                        !("LOAN_OFFICER".equals(role) || "ADMIN".equals(role))) {
                    res.sendError(HttpServletResponse.SC_FORBIDDEN, "Officer/Admin only");
                    return;
                }

                // ✅ VERIFY
                if (path.contains("/loan/verify") &&
                        !"LOAN_OFFICER".equals(role)) {
                    res.sendError(HttpServletResponse.SC_FORBIDDEN, "Officer only");
                    return;
                }

                // ✅ ADMIN
                if ((path.contains("/loan/approve") || path.contains("/loan/reject"))
                        && !"ADMIN".equals(role)) {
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

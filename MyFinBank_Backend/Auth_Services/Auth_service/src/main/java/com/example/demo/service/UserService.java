package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.exception.UserNotFoundException;
import com.example.demo.util.JwtUtil;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    public User register(User user) {
        return repo.save(user);
    }

    public String login(String email, String password) {

        User user = repo.findByEmail(email);

        if (user == null) {
            throw new UserNotFoundException("User not found");
        }

        if (!user.getPassword().equals(password)) {
            throw new UserNotFoundException("Invalid password");
        }
        

        // ✅ SEND EMAIL + ROLE IN TOKEN
        return jwtUtil.generateToken(user.getEmail(), user.getRole());
    }
}
package com.dhruv.service;

import com.dhruv.config.JwtUtil;
import com.dhruv.dto.AuthResponse;
import com.dhruv.dto.LoginRequest;
import com.dhruv.dto.RegisterRequest;
import com.dhruv.model.entity.User;
import com.dhruv.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        if (request.getName() == null || request.getName().trim().isEmpty()) {
            return new AuthResponse(false, "Name is required", null, null, null, null, null);
        }

        if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
            return new AuthResponse(false, "Email is required", null, null, null, null, null);
        }

        if (request.getPassword() == null || request.getPassword().trim().length() < 6) {
            return new AuthResponse(false, "Password must be at least 6 characters", null, null, null, null, null);
        }

        if (userRepository.existsByEmail(request.getEmail().trim())) {
            return new AuthResponse(false, "Email already registered", null, null, null, null, null);
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setEmail(request.getEmail().trim());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        User savedUser = userRepository.save(user);
        String token = jwtUtil.generateToken(savedUser.getEmail(), savedUser.getRole());

        return new AuthResponse(
                true,
                "Registration successful",
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                token
        );
    }

    public AuthResponse login(LoginRequest request) {
        if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
            return new AuthResponse(false, "Email is required", null, null, null, null, null);
        }

        if (request.getPassword() == null || request.getPassword().trim().isEmpty()) {
            return new AuthResponse(false, "Password is required", null, null, null, null, null);
        }

        User user = userRepository.findByEmail(request.getEmail().trim()).orElse(null);

        if (user == null) {
            return new AuthResponse(false, "User not found", null, null, null, null, null);
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return new AuthResponse(false, "Invalid password", null, null, null, null, null);
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        return new AuthResponse(
                true,
                "Login successful",
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                token
        );
    }
}